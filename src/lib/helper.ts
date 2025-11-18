/*export function calculateTimeLeft(deadlineIsoString: string): string {
    const deadlineDate = new Date(deadlineIsoString);
    const currentDate = new Date();
    const timeDifference = deadlineDate.getTime() - currentDate.getTime();
  
    if (timeDifference <= 0) {
      return "Deadline has passed";
    }
  
    const daysLeft = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hoursLeft = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutesLeft = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
  
    let readableFormat = "";
  
    if (daysLeft > 0) {
      readableFormat += `${daysLeft} day${daysLeft > 1 ? "s" : ""} `;
    }
    if (hoursLeft > 0) {
      readableFormat += `${hoursLeft} hour${hoursLeft > 1 ? "s" : ""} `;
    }
   if (minutesLeft > 0) {
     readableFormat += `${minutesLeft} minute${minutesLeft > 1 ? "s" : ""} `;
   }
  
    return readableFormat.trim();
  }*/
    export function calculateTimeLeft(deadlineIsoString: string): string {
      const deadlineDate = new Date(deadlineIsoString);
      const currentDate = new Date();
      const timeDifference = deadlineDate.getTime() - currentDate.getTime();
  
      if (timeDifference <= 0) {
          return "Deadline has passed";
      }
  
      // Calculate total time left in hours
      const totalHoursLeft = Math.floor(timeDifference / (1000 * 60 * 60));
  
      return `${totalHoursLeft} hour${totalHoursLeft > 1 ? "s" : ""}`;
  }
  