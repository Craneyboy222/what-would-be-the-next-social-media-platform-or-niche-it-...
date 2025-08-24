import { exec } from 'child_process';
import logger from '../utils/logger';

class BackupService {
  async scheduleBackup(cronTime: string): Promise<void> {
    try {
      exec(`echo "${cronTime} pg_dump -U username -h localhost dbname > backup.sql" | crontab -`, (error, stdout, stderr) => {
        if (error) {
          logger.error('Error scheduling backup: ', error);
          throw error;
        }
        logger.info('Backup scheduled successfully');
      });
    } catch (error) {
      logger.error('Error scheduling backup: ', error);
      throw error;
    }
  }
}

export default new BackupService();