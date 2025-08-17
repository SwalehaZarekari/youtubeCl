export const API_KEY="AIzaSyD5nes3iX4uYhgGDPX4zguT4Qq_15o06a8";


export const YOUTUBE_VIDEO_API ="https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&key=" +
API_KEY ;

export const yt_suggestion="http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=";


export function formatNumber(num) {
  if (num >= 1000000) { 
    return (num / 1000000).toFixed(0).replace(/\.00$/, '') + 'M';
  } else if (num >= 1000) {
    return (num / 1000)
      .toFixed(0)       
      .replace(/\.0$/, '') + 'K';     
  }
  return num.toString(); 
}



