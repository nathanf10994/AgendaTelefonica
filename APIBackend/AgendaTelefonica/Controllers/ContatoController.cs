using AgendaTelefonica.DTOs;
using AgendaTelefonica.Models;
using AgendaTelefonica.Repository;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AgendaTelefonica.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContatoController : ControllerBase
    {
        private readonly AppDbContext _appDbContext;

        public ContatoController(AppDbContext appDbContext) => _appDbContext = appDbContext;

        [HttpPost]
        public async Task<IActionResult> AddContato(ContatoDto dto)
        {

            var contato = new Contato
            {
                Nome = dto.Nome,
                Idade = dto.Idade,
                Telefones = dto.Telefones.Select(n => new Telefone { Numero = n }).ToList()
            };
            
            _appDbContext.Contatos.Add(contato);
            await _appDbContext.SaveChangesAsync();
            return Ok(contato);
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Contato>>> GetContatos()
        {
            return Ok(await _appDbContext.Contatos.Include(c => c.Telefones).ToListAsync());
        }
              
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateContato(long id, ContatoDto dto)
        {
            var contato = await _appDbContext.Contatos.Include(c => c.Telefones).FirstOrDefaultAsync(c => c.Id == id);
            if (contato == null) return NotFound();

            contato.Nome = dto.Nome;
            contato.Idade = dto.Idade;
            contato.Telefones.Clear();
            contato.Telefones = dto.Telefones.Select(n => new Telefone { Numero = n}).ToList();
            
            await _appDbContext.SaveChangesAsync();
            return Ok(contato);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteContato(long id)
        {
            var contato = await _appDbContext.Contatos.FindAsync(id);
            if (contato == null) return NotFound();

            _appDbContext.Contatos.Remove(contato);

            await CriarLogExclusao(contato);

            await _appDbContext.SaveChangesAsync();
            return Ok();
        }

        private async Task CriarLogExclusao(Contato contato)
        {
            string caminhoLog = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "logs");
            Directory.CreateDirectory(caminhoLog);

            string caminhoArquivo = Path.Combine(caminhoLog, "log_exclusoes.txt");

            string log = $"{DateTime.Now: yyyy-MM-dd HH:mm:ss} | Contato excluido ID={contato.Id}, Nome={contato.Nome}{Environment.NewLine}";

            await System.IO.File.AppendAllTextAsync(caminhoArquivo, log);
        }
    }
}
