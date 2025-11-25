import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('consulta_veterinaria')
export class ConsultaVeterinaria {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;
  @Column()
  nombreMascota: string;
  @Column()
  especie: string;
  @Column()
  edad: number;
  @Column()
  nombreDueno: string;
  @Column()
  telefonoContacto: string;
  @Column()
  fechaConsulta: Date;
  @Column()
  motivoConsulta: string;
  @Column()
  costoConsulta: number;
  @Column()
  estado: string;
}
