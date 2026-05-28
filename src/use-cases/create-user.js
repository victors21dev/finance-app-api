import { v4 as uuidv4 } from 'uuid/v4'
import bcrypt from 'bcrypt'

import PostgresUserRepository from '../repositories/postgres-user-repository.js'

export class CreateUserUseCase {
    async execute(createUserParams) {
        // TODO: verificar se o email já estar em uso

        // gerar id usuario
        const userId = uuidv4()

        // criptografar a senha
        const hashPassword = await bcrypt.hash(createUserParams.password, 10)

        // inserir o usuário no banco
        const user = {
            ...createUserParams,
            id: userId,
            password: hashPassword,
        }

        // Chamar repositório
        const postgresCreateUserRepository = new PostgresUserRepository()

        const createUser = await postgresCreateUserRepository.execute(user)

        return createUser
    }
}
