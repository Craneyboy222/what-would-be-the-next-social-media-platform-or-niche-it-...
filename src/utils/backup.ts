import { exec } from 'child_process';

export const backupDatabase = async () => {
  const backupCommand = `pg_dump --no-owner --file=backup.sql ${process.env.DATABASE_URL}`;
  exec(backupCommand, (error, stdout, stderr) => {
    if (error) {
      console.error('Error during backup', error);
      return;
    }
    console.log('Backup completed successfully');
  });
};