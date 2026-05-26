using ContactBook.Server.Application.Interfaces;
using ContactBook.Server.Application.Services;
using ContactBook.Server.Infrastructure.Repositories;
namespace ContactBook.Server
{
    public static class DI
    {
        public static void RegisterService(this IServiceCollection services)
        {
            services
                .AddScoped<ContactService>();
        }
        public static void RegisterRepositoriesDependencies(this IServiceCollection services)
        {
            services
                .AddScoped<IContactRepository, ContactRepository>();
        }
    }
}
