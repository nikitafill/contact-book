using ContactBook.Server.Application.DTOs;
using ContactBook.Server.Application.Interfaces;
using ContactBook.Server.Domain.Entities;

namespace ContactBook.Server.Application.Services
{
    public class ContactService
    {
        private readonly IContactRepository _repository;

        public ContactService(IContactRepository repository)
        {
            _repository = repository;
        }
        public async Task<List<ContactDto>> GetContacts()
        {
            var contacts = await _repository.GetAllAsync();

            return contacts.Select(c => new ContactDto
            {
                Id = c.Id,
                Name = c.Name,
                PhoneNumber  = c.PhoneNumber,
                JobTitle = c.JobTitle,
                BirthDate = c.BirthDate
            }).ToList();
        }
        public async Task AddAsync(CreateContactDto dto)
        {
            var contact = new Contact
            {
                Name = dto.Name,
                PhoneNumber = dto.PhoneNumber,
                JobTitle = dto.JobTitle,
                BirthDate= dto.BirthDate
            };
            
            await _repository.AddAsync(contact);
            await _repository.SaveChangesAsync();
        }
        public async Task UpdateAsync(int id, UpdateContactDto updatedContact)
        {
            var currentContact = await _repository.GetByIdAsync(id);

            if (currentContact == null)
                throw new Exception("Not found");

            currentContact.Name = updatedContact.Name;
            currentContact.PhoneNumber = updatedContact.PhoneNumber;
            currentContact.JobTitle = updatedContact.JobTitle;
            currentContact.BirthDate = updatedContact.BirthDate;

            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(int id)
        {
            var contact = await _repository.GetByIdAsync(id);
            if (contact != null)
            {
                _repository.Delete(contact);
                await _repository.SaveChangesAsync();
            }
        }
    }
}
