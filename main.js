let persone = {
     nome: 'Angela',
     cognome: 'Aruanno',
     eta: 24,
     presentarsi: function() {
         console.log(`Ciao, sono ${this.nome} ${this.cognome} e ho ${this.eta} anni.`);
     }
}


persone.presentarsi()