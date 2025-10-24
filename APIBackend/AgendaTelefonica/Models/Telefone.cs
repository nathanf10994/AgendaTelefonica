using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace AgendaTelefonica.Models
{
    [Table("Telefone")]
    public class Telefone
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("Id")]
        public long Id { get; set; }

        [Required]
        [Column("IdContato")]
        public long IdContato { get; set; }

        [ForeignKey(nameof(IdContato))]
        [JsonIgnore]
        public Contato Contato { get; set; }

        [Required]
        [MaxLength(16)]
        [Column("Numero")]
        public string Numero {  get; set; }
    }
}
