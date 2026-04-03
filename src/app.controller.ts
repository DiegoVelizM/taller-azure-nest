import { Controller, Get, Param, Post, Body , ParseIntPipe, BadRequestException} from '@nestjs/common';
import { AppService } from './app.service';
import { CreateOperacionDto } from './dto/create-operacion.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return {
      nombre: 'Diego',
      apellido: 'Véliz',
    };
  }

  @Get(':number')
  getNumber(@Param('number', ParseIntPipe) number: number) {
    const resultado = (number + 5) * 2;
    return { numeroIngresado: number,
      resultado };
  };
  
  @Post('operacion')
  crearOperacion(@Body() body: CreateOperacionDto) {
    const { nombre, edad, n } = body;
    if (n === 0){
      throw new BadRequestException('El número divisor no puede ser cero');
    }
    return {
      frase: `Hola ${nombre}, tu edad es ${edad} años.`,
      calculo: edad/n,
    };
  }
}
