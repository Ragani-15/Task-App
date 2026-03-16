import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { UserServices } from './app.service';

@Controller()
export class AppController {

  constructor(private readonly appService: UserServices) {}

  @Get()
  getUser() {
    return this.appService.getUser();
  }

  @Post()
  createUser(@Body() body:any) {
    return this.appService.createUser(body);
  }

  @Put(':id')
  updateUser(@Param('id') id:number, @Body() body:any) {
    return this.appService.updateUser(Number(id), body);
  }

  @Patch(':id')
  patchUser(@Param('id') id:number, @Body() body:any) {
    return this.appService.patchUser(Number(id), body);
  }

  @Delete(':id')
  deleteUser(@Param('id') id:number) {
    return this.appService.deleteUser(Number(id));
  }

}