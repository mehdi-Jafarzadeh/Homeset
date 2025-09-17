const buildingHover = (floor) =>{
        switch (floor) {
                case 3:  
                        document.getElementById('landing-sec3-building-floor-text-3').style.display="flex"
                        break;
                case 2:  
                        document.getElementById('landing-sec3-building-floor-text-2').style.display="flex"
                        break;
                case 1:  
                        document.getElementById('landing-sec3-building-floor-text-1').style.display="flex"
                        break;
                case 0:  
                        document.getElementById('landing-sec3-building-floor-text-0').style.display="flex"
                        break;
                
        }
}
const buildingNotHover = (floor) =>{
        switch (floor) {
                case 3:  
                        document.getElementById('landing-sec3-building-floor-text-3').style.display="none"
                        break;
                case 2:  
                        document.getElementById('landing-sec3-building-floor-text-2').style.display="none"
                        break;
                case 1:  
                        document.getElementById('landing-sec3-building-floor-text-1').style.display="none"
                        break;
                case 0:  
                        document.getElementById('landing-sec3-building-floor-text-0').style.display="none"
                        break;
                
        }
        
}