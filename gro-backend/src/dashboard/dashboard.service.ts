import { Injectable } from '@nestjs/common';
import { db } from 'src/database/database';

@Injectable()
export class DashboardService {

async stats() {
    try {
        const [totalUsers]: any    = await db.query("SELECT COUNT(*) as count FROM users");
        const [totalPosts]: any    = await db.query("SELECT COUNT(*) as count FROM posts");
        const [activePosts]: any   = await db.query("SELECT COUNT(*) as count FROM posts WHERE status = 1");
        const [inactivePosts]: any = await db.query("SELECT COUNT(*) as count FROM posts WHERE status = 0");
        const [todayPosts]: any    = await db.query("SELECT COUNT(*) as count FROM posts WHERE DATE(created_at) = CURDATE()");
        const [activeUsers]: any   = await db.query("SELECT COUNT(*) as count FROM users WHERE active_status = 1");

        return {
            success: true,
            data: {
                totalUsers:    totalUsers[0].count,
                totalPosts:    totalPosts[0].count,
                activePosts:   activePosts[0].count,
                inactivePosts: inactivePosts[0].count,
                todayPosts:    todayPosts[0].count,
                activeUsers:   activeUsers[0].count,
            }
        };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch stats", error: error };
    }
}

async recentPosts() {
    try {
        const [posts]: any = await db.query(
            "SELECT id, title, created_by, created_at, status FROM posts ORDER BY created_at DESC LIMIT 5"
        );

        return {
            success: true,
            data: posts
        };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch recent posts", error: error };
    }
}

async recentUsers() {
    try {
        const [users]: any = await db.query(
            "SELECT id, user_id, fullname, email, active_status FROM users ORDER BY id DESC LIMIT 5"
        );

        return {
            success: true,
            data: users
        };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch recent users", error: error };
    }
}
  
async weeklyPosts() {
    try {
        const [posts]: any = await db.query(
            `SELECT DAYNAME(created_at) as day, COUNT(*) as count 
             FROM posts 
             WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY) 
             GROUP BY DAYNAME(created_at), DAYOFWEEK(created_at)
             ORDER BY DAYOFWEEK(created_at)`
        );

        return {
            success: true,
            data: posts
        };
    } catch (error) {
        console.log(error);
        return { success: false, message: "Failed to fetch weekly posts", error: error };
    }
}

}