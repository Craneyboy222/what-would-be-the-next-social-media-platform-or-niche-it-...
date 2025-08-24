import { exec } from 'child_process';

class BackupService {
  async createBackup() {
    const backupCommand = 'pg_dump -U user -h localhost -d mydatabase -F c -b -v -f /path/to/backup';
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        return;
      }
      console.log('Backup completed:', stdout);
    });
  }
}

export default new BackupService();