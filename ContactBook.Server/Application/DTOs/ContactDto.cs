namespace ContactBook.Server.Application.DTOs
{
    public class ContactDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string PhoneNumber { get; set; }
        public string JobTitle { get; set; }
        public DateOnly BirthDate { get; set; }
    }
}
