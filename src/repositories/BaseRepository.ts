import { Pool } from 'pg';

class BaseRepository {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  protected handleError(error: any) {
    console.error('Database Error:', error);
    throw new Error('Database operation failed');
  }

  async findById(id: number) {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1;`, [id]);
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateById(id: number, updates: object) {
    const setClause = Object.keys(updates)
      .map((key, index) => `${key} = $${index + 1}`)
      .join(', ');
    const values = Object.values(updates);

    try {
      const result = await this.pool.query(
        `UPDATE ${this.tableName} SET ${setClause} WHERE id = $${values.length + 1} RETURNING *;`,
        [...values, id]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteById(id: number) {
    try {
      const result = await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1 RETURNING *;`, [id]);
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { BaseRepository };