using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AgendaTelefonica.Models
{
    [Table("Contato")]
    public class Contato
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("Id")]
        public long Id { get; set; }

        [Required]
        [MaxLength(100)]
        [Column("Nome")]
        public string Nome { get; set; }

        [Column("Idade")]
        public int Idade { get; set; }

        public ICollection<Telefone> Telefones { get; set; } = new List<Telefone>();
    }
}
