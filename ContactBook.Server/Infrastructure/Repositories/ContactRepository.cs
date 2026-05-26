using Microsoft.EntityFrameworkCore;
using ContactBook.Server.Application.Interfaces;
using ContactBook.Server.Domain.Entities;
using ContactBook.Server.Infrastructure.Data;
using ContactBook.Server.Application.Interfaces;

namespace ContactBook.Server.Infrastructure.Repositories
{
    public class ContactRepository : IContactRepository
    {
        private readonly AppDbContext _context;

        public ContactRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task AddAsync(Contact exercise)
        {
            await _context.Contacts.AddAsync(exercise);
        }
        public void Update(Contact exercise)
        {
            _context.Contacts.Update(exercise);
        }
        public void Delete(Contact exercise)
        {
            _context.Contacts.Remove(exercise);
        }
        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }
        public async Task<List<Contact>> GetAllAsync()
        {
            return await _context.Contacts.ToListAsync();
        }
        public async Task<Contact?> GetByIdAsync(int id)
        {
            return await _context.Contacts.FindAsync(id);
        }
    }
}
