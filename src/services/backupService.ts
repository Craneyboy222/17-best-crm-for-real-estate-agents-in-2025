import { exec } from 'child_process';

class BackupService {
  public async backupDatabase() {
    try {
      const command = 'pg_dump -U user -h localhost dbname > backup.sql'; // Adjust with real credentials
      exec(command, (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error:', stderr);
          throw error;
        }
        console.log('Backup completed:', stdout);
      });
    } catch (err) {
      console.error('Backup service error:', err);
      throw err;
    }
  }
}

export default new BackupService();