import { exec } from 'child_process';

class SeedingService {
  public async runSeeders(): Promise<void> {
    return new Promise((resolve, reject) => {
      exec('npx sequelize-cli db:seed:all', (error, stdout, stderr) => {
        if (error) {
          console.error('Seeding error:', stderr);
          return reject('Failed to run seeders');
        }
        console.log('Seeders executed:', stdout);
        resolve();
      });
    });
  }
}

export default new SeedingService();