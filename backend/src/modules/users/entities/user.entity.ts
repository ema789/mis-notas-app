// Importa los decoradores y herramientas que TypeORM necesita
// para convertir esta clase en una entidad de la base de datos.
import {
  Entity, // Indica que la clase representa una tabla.
  PrimaryGeneratedColumn, // Define la clave primaria autogenerada.
  Column, // Define una columna de la tabla.
  CreateDateColumn, // Guarda automáticamente la fecha de creación.
  UpdateDateColumn, // Actualiza automáticamente la fecha de modificación.
  OneToMany, // Define una relación 1:N (uno a muchos).
} from 'typeorm';

// Importa la entidad Note para poder establecer la relación User → Note.
import { Note } from '../../notes/entities/note.entity';

// Indica que la clase User representa la tabla "users" en PostgreSQL.
@Entity('users')
export class User {
  // Crea la clave primaria de la tabla.
  // 'uuid' hace que TypeORM genere un identificador único.
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // Define la columna "name".
  // length: 100 limita el tamaño máximo a 100 caracteres.
  @Column({ length: 100 })
  name!: string;

  // Define la columna "last_name" en PostgreSQL.
  // En TypeScript la propiedad se llama "lastName".
  @Column({ name: 'last_name', length: 100 })
  lastName!: string;

  // Define la columna "phone".
  // nullable: true significa que puede quedar sin valor.
  @Column({ length: 20, nullable: true })
  phone!: string;

  // Define el email del usuario.
  // unique: true evita que dos usuarios tengan el mismo email.
  @Column({ unique: true, length: 150 })
  email!: string;

  // Guarda la contraseña del usuario.
  // select: false evita que aparezca automáticamente
  // cuando TypeORM consulta un usuario.
  @Column({ select: false })
  password!: string;

  // Guarda automáticamente cuándo se creó el usuario.
  // En PostgreSQL se almacena en "created_at".
  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  // Actualiza automáticamente la fecha cada vez que se modifica el usuario.
  // En PostgreSQL se almacena en "updated_at".
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  // Define una relación de uno a muchos.
  // Un User puede tener muchas Notes.
  @OneToMany(() => Note, (note) => note.user)
  notes!: Note[];
}
