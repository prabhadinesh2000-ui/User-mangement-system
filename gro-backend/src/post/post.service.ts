import { Injectable } from '@nestjs/common';
import { db } from 'src/database/database';

@Injectable()
export class PostService {

  async ViewPost() {

            const [rows]: any = await db.query(`
                                      SELECT
                                          p.id,
                                          p.title,
                                          p.description,
                                          p.image,
                                          p.status,
                                          u.email,
                                          DATE_FORMAT(p.created_at, '%d %b %Y %h:%i %p') AS created_at,
                                          DATE_FORMAT(p.updated_at, '%d %b %Y %h:%i %p') AS updated_at,
                                          p.created_by,
                                          u.fullname AS post_by
                                      FROM posts p
                                      INNER JOIN users u
                                          ON p.created_by = u.user_id and p.status=1  
                                      ORDER BY p.created_at DESC
                                      `);
                                    //return rows;


          const result: any[] = [];



          for (const row of rows) {
            const [likedUsers]: any = await db.query(
              `SELECT u.email AS usermail
               FROM post_comments p
               INNER JOIN users u
               ON p.done_by = u.user_id and done='L' and done_post=?`,
              [row.id]
            );
            const [comments]: any = await db.query(
               `SELECT
                    u.fullname AS user	,
                    DATE_FORMAT(p.done_on, '%d %b %Y %h:%i %p') AS time,
                    p.cmt_data as comment
                FROM post_comments p
                INNER JOIN users u
                    ON p.done_by = u.user_id and p.done='C' and p.done_post=?`,
              [row.id]
            );
            result.push({
              id: row.id,
              post_by: row.post_by,
              post_by_email:row.email,
              title: row.title,
              description: row.description,
              created_at: row.created_at,
              likes: likedUsers.length,

              likedUsers: likedUsers.map((x: any) => x.usermail),

              comments: comments.map((c: any) => ({
                // id: c.id,
                user: c.user,
                time: c.time,
                comment: c.comment,
              })),
            });
}

return result;
            

      
    }

  async addPost(body: any) {
  try {
    const { title, description, created_by } = body;

    const [result]: any = await db.query(`INSERT INTO posts (title, description, created_by) VALUES (?, ?, ?)`, [title, description, created_by]);

    return {
      success: true,
      message: "Post Created Successfully",
      postId: result.insertId,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to create post",
      error: error,
    };
  }
  }

  

 async addcomment(body: any){
  try{
            
          await db.query(
            `INSERT INTO post_comments (done, done_by, done_post,cmt_data)
            VALUES ('C', ?, ?, ?)`,
            [body.userId, body.postId,body.comment]
          );

          return {
            success: true,
            message: 'comment added'
          };

  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: error,
    };
  }
}

async toggleLike(body: any) {
          try {
                const [result]: any = await db.query(
          `SELECT * 
          FROM post_comments 
          WHERE done_by = ? 
            AND done_post = ? 
            AND done = 'L'`,
          [body.userId, body.postId]
        );

        if (result.length > 0) {
          await db.query(
            `DELETE FROM post_comments
            WHERE done_by = ?
              AND done_post = ?
              AND done = 'L'`,
            [body.userId, body.postId]
          );

          return {
            success: true,
            liked: false,
            message: 'Like removed'
          };
        } else {
          await db.query(
            `INSERT INTO post_comments (done, done_by, done_post)
            VALUES ('L', ?, ?)`,
            [body.userId, body.postId]
          );

          return {
            success: true,
            liked: true,
            message: 'Like added'
          };
}
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: error,
    };
  }
}
async deletePost(body: any) {
    try {
      const { postId, userId } = body;
 
      const [postRows]: any = await db.query(
        `SELECT id from posts where id = ? AND created_by = ?`,
        [postId, userId]
      );
 
      if (postRows.length === 0) {
        return {
           success: false,
          message: 'Post not not created by you, you cant delete this post',
        };
      }
 
      await db.query(
        `DELETE FROM post_comments WHERE done_post = ?`, 
        [postId] //delete all likes and comments
      );
 
      await db.query(
        `update posts set status = 0 where id = ?`, 
        [postId] //make inactive post
      );
 
      return {
         success: true,
        message: 'Post deleted successfully',
      };
    } 
    catch (error) {
      console.log(error);
      return {
        success: false,
          message: 'Failed to delete post',
        error: error,
      };
    }
  }





}
