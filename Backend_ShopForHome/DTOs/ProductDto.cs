using System.ComponentModel.DataAnnotations;

namespace ShopForHome.DTOs
{
    public class ProductDto
    {
        [Required] public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        [Required] public decimal Price { get; set; }
        [Required] public int Stock { get; set; }
        public double Rating { get; set; }
        public string? ImageUrl { get; set; }
        [Required] public int CategoryId { get; set; }
    }

    public class ProductFilterDto
    {
        public int? CategoryId { get; set; }
        public decimal? MinPrice { get; set; }
        public decimal? MaxPrice { get; set; }
        public double? MinRating { get; set; }
        public string? SearchTerm { get; set; }
    }
}