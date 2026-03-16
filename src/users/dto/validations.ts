import {IsString, IsEmail,IsNotEmpty, isString} from 'class-validator';

export class Validations{
    @IsString()
    @IsNotEmpty()
    name:string;

    @IsNotEmpty()
    @IsEmail()
    email:string;

    @IsNotEmpty()
    @IsString()
    gender:string;

    @IsNotEmpty()
    @IsString()
    address:string
}