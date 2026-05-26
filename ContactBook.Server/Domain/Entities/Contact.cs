using ContactBook.Server.Domain.Entities;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace ContactBook.Server.Domain.Entities
{
    public class Contact
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]
        public string PhoneNumber { get; set; }
        [Required]
        public string JobTitle { get; set; }
        [Required]
        public DateOnly BirthDate { get; set; }
    }
}
