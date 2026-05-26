using ContactBook.Server.Domain.Entities;

namespace ContactBook.Server.Application.Interfaces
{
    public interface IContactRepository
    {
        Task AddAsync(Contact contact);
        void Update(Contact contact);
        void Delete(Contact contact);
        Task SaveChangesAsync();
        Task<List<Contact>> GetAllAsync();
        Task<Contact?> GetByIdAsync(int id);
    }
}
