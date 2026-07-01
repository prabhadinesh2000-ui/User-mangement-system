import { Injectable } from '@nestjs/common';
import { db } from 'src/database/database';
import * as bcrypt from 'bcrypt';


@Injectable()
export class ProfileService {
  
    async userList() {

            const [rows]: any = await db.query(`SELECT * from users`,[]);
            return rows;
      
    }

     async AddUser(user: any) {

    const saltRounds = 10;
     const encryptedPassword = await bcrypt.hash(user.password, saltRounds); //password encrypt and stores
    const query = `
      INSERT INTO users
      (
        address,
        account,
        fullname,
        email,
        password,
        phone,
        gender,
        dob,
        usertype
      )
      VALUES
      (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      user.address,
      user.account,
      user.fullname,
      user.email,
      encryptedPassword,
      user.phone,
      user.gender,
      user.dob,
      user.usertype,
    ];

    const [result]: any = await db.query(query, values);

    return {
      message: 'User created successfully',
      insertId: result.insertId,
    };
  }


    async  deleteUser(body: any) {
       const { user_id } = body;

            const [result]: any = await db.query(
              `UPDATE users
              SET active_status = 1
              WHERE user_id = ?`,
              [user_id]
            );

            return {
              message: "User deleted successfully",
              affectedRows: result.affectedRows,
            };
    }


    async editUser(body: any) {

    const saltRounds = 10;
     const encryptedPassword = await bcrypt.hash(body.password, saltRounds); //password encrypt and stores
 

        try {
          const {
            user_id,
            fullname,
            email,
            address,
            password,
            phone,
          } = body;

          const [result]: any = await db.query(
            `
            UPDATE users
            SET
              fullname = ?,
              email = ?,
              address = ?,
              password = ?,
              phone = ?
            WHERE user_id = ?
            `,
            [
              fullname,
              email,
              address,
              encryptedPassword,
              phone,
              user_id,
            ],
          );

          if (result.affectedRows === 0) {
            return {
              success: false,
              message: "User not found",
            };
          }

          return {
            success: true,
            message: "User updated successfully",
          };
        } catch (error) {
          console.error("Edit User Error:", error);

          return {
            success: false,
            message: "Failed to update user",
            error: error
          };
        }
      }

}
