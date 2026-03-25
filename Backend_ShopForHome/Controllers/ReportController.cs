using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShopForHome.Data;

namespace ShopForHome.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class ReportController : ControllerBase
    {
        private readonly AppDbContext _context;
        public ReportController(AppDbContext context) => _context = context;

        [HttpGet("sales")]
        public async Task<IActionResult> SalesReport(
            [FromQuery] DateTime from,
            [FromQuery] DateTime to)
        {
            var orders = await _context.Orders
                .Include(o => o.OrderItems).ThenInclude(oi => oi.Product)
                .Include(o => o.User)
                .Where(o => o.OrderDate >= from && o.OrderDate <= to)
                .ToListAsync();

            var report = new
            {
                From = from,
                To = to,
                TotalOrders = orders.Count,
                TotalRevenue = orders.Sum(o => o.TotalAmount - o.DiscountAmount),
                Orders = orders.Select(o => new
                {
                    o.OrderId,
                    o.OrderDate,
                    CustomerName = o.User!.FullName,
                    o.TotalAmount,
                    o.DiscountAmount,
                    o.Status,
                    Items = o.OrderItems.Select(oi => new
                    {
                        ProductName = oi.Product!.Name,
                        oi.Quantity,
                        oi.UnitPrice
                    })
                })
            };

            return Ok(report);
        }

        [HttpGet("low-stock")]
        public async Task<IActionResult> LowStockReport()
        {
            var lowStock = await _context.Products
                .Include(p => p.Category)
                .Where(p => p.IsActive && p.Stock < 10)
                .ToListAsync();

            return Ok(new { Count = lowStock.Count, Products = lowStock });
        }
    }
}