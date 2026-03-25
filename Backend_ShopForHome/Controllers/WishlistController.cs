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
    [Authorize]
    public class WishlistController : ControllerBase
    {
        private readonly AppDbContext _context;
        public WishlistController(AppDbContext context) => _context = context;

        private int GetUserId() =>
            int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        [HttpGet]
        public async Task<IActionResult> GetWishlist()
        {
            var userId = GetUserId();
            var wishlist = await _context.Wishlists
                .Include(w => w.WishlistItems)
                .ThenInclude(wi => wi.Product)
                .FirstOrDefaultAsync(w => w.UserId == userId);

            return Ok(wishlist);
        }

        [HttpPost("add/{productId}")]
        public async Task<IActionResult> AddToWishlist(int productId)
        {
            var userId = GetUserId();
            var wishlist = await _context.Wishlists
                .Include(w => w.WishlistItems)
                .FirstOrDefaultAsync(w => w.UserId == userId);

            if (wishlist == null) return NotFound();

            if (wishlist.WishlistItems.Any(wi => wi.ProductId == productId))
                return BadRequest(new { message = "Product already in wishlist." });

            wishlist.WishlistItems.Add(new WishlistItem
            {
                WishlistId = wishlist.WishlistId,
                ProductId = productId
            });

            await _context.SaveChangesAsync();
            return Ok(new { message = "Added to wishlist." });
        }

        [HttpDelete("remove/{wishlistItemId}")]
        public async Task<IActionResult> RemoveFromWishlist(int wishlistItemId)
        {
            var item = await _context.WishlistItems.FindAsync(wishlistItemId);
            if (item == null) return NotFound();

            _context.WishlistItems.Remove(item);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Removed from wishlist." });
        }
    }
}