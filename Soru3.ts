class Logger {
  private logHistory: string[] = [];

  log(message: string) {
    console.log(message);
    this.logHistory.push(message);
  }

  getHistory() {
    return this.logHistory;
  }
}
const logger = new Logger();
logger.log("Sistem başlatıldı.");
logger.log("Database bağlantısı başarılı.");
console.log("Log Geçmişi:", logger.getHistory());