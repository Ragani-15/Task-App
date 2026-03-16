import { Injectable } from '@nestjs/common';
import { Iuser } from './users/userInterface';

const users: Iuser[] = [];

@Injectable()
export class UserServices {

  getUser() {
    return {
      message: "Users fetched successfully!",
      users
    };
  }

  createUser(userData: any) {

    const newUser: Iuser = {
      id: users.length + 1,
      ...userData
    };

    users.push(newUser);

    return {
      message: "User created successfully",
      user: newUser
    };
  }

  updateUser(id: number, userData: any) {

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
      return { message: "User not found" };
    }

    users[index] = {
      id,
      ...userData
    };

    return {
      message: "User updated successfully",
      user: users[index]
    };
  }

  patchUser(id: number, userData: any) {

    const user = users.find(user => user.id === id);

    if (!user) {
      return { message: "User not found" };
    }

    Object.assign(user, userData);

    return {
      message: "User partially updated",
      user
    };
  }

  deleteUser(id: number) {

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
      return { message: "User not found" };
    }

    const deletedUser = users.splice(index, 1);

    return {
      message: "User deleted successfully",
      user: deletedUser
    };
  }

}