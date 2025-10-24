namespace AgendaTelefonica.DTOs
{
    public class ContatoDto
    {
        public string Nome { get; set; }
        public int Idade { get; set; }
        public List<string> Telefones { get; set; } = new List<string>();
    }
}
