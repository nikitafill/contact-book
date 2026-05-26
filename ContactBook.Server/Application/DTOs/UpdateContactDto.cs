namespace ContactBook.Server.Application.DTOs
{
    public class UpdateContactDto
    {
        public string Name { get; set; }
        public string PhoneNumber { get; set; }
        public string JobTitle { get; set; }
        public DateOnly BirthDate { get; set; }
    }
}
