import { exec } from 'child_process';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -F c ${process.env.DB_NAME} > ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error(`Backup failed: ${stderr}`);
    } else {
      console.log('Database backup successful');
    }
  });
};