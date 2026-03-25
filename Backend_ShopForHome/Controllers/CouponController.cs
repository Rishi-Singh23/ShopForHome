using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using ShopForHome.Data;
using ShopForHome.Models;

namespace ShopForHome.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CouponController : ControllerBase
    {
        private readonly AppDbContext _context;
        public CouponController(AppDbContext context) => _context = context;

        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAll()
        {
            var coupons = await _context.Coupons.ToListAsync();
            return Ok(coupons);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] Coupon coupon)
        {
            if (await _context.Coupons.AnyAsync(c => c.Code == coupon.Code))
                return BadRequest(new { message = "Coupon code already exists." });

            _context.Coupons.Add(coupon);
            await _context.SaveChangesAsync();
            return Ok(coupon);
        }

        [HttpPost("assign")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> AssignToUsers([FromBody] AssignCouponDto dto)
        {
            foreach (var userId in dto.UserIds)
            {
                var exists = await _context.UserCoupons
                    .AnyAsync(uc => uc.UserId == userId && uc.CouponId == dto.CouponId);

                if (!exists)
                {
                    _context.UserCoupons.Add(new UserCoupon
                    {
                        UserId = userId,
                        CouponId = dto.CouponId
                    });
                }
            }

            await _context.SaveChangesAsync();
            return Ok(new { message = "Coupon assigned to users." });
        }

        [HttpGet("my-coupons")]
        [Authorize]
        public async Task<IActionResult> MyCoupons()
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var coupons = await _context.UserCoupons
                .Include(uc => uc.Coupon)
                .Where(uc => uc.UserId == userId && !uc.IsUsed)
                .ToListAsync();

            return Ok(coupons);
        }

        [HttpPost("validate")]
        [Authorize]
        public async Task<IActionResult> Validate([FromBody] string code)
        {
            var userId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var userCoupon = await _context.UserCoupons
                .Include(uc => uc.Coupon)
                .FirstOrDefaultAsync(uc =>
                    uc.UserId == userId &&
                    uc.Coupon!.Code == code &&
                    !uc.IsUsed &&
                    uc.Coupon.IsActive &&
                    uc.Coupon.ExpiryDate > DateTime.UtcNow);

            if (userCoupon == null)
                return BadRequest(new { message = "Invalid or expired coupon." });

            return Ok(new
            {
                message = "Coupon valid.",
                discountPercent = userCoupon.Coupon!.DiscountPercent
            });
        }
    }

    public class AssignCouponDto
    {
        public int CouponId { get; set; }
        public List<int> UserIds { get; set; } = new();
    }
}