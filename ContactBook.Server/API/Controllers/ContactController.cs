using Microsoft.AspNetCore.Mvc;
using ContactBook.Server.Application.DTOs;
using ContactBook.Server.Application.Services;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly ContactService _service;

    public ContactController(ContactService service)
    {
        _service = service;
    }
    [HttpGet]
    public async Task<IActionResult> Get()
    {
        return Ok(await _service.GetContacts());
    }
    [HttpPost]
    public async Task<IActionResult> Create(CreateContactDto dto)
    {
        await _service.AddAsync(dto);
        return Ok();
    }

    [HttpPatch("{id}/update")]
    public async Task<IActionResult> Update(int id, UpdateContactDto dto)
    {
        await _service.UpdateAsync(id, dto);
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        await _service.DeleteAsync(id);
        return NoContent();
    }
}
