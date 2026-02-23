const temperaturaEmCelcius = [ 40, 32, 25];
const temperaturaEmFarenheit = temperaturaEmCelcius.map(graus => (graus * 1.8) + 32)

console.log(temperaturaEmFarenheit); 
