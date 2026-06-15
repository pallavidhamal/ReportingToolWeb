	
function authHeader() {
	
	
    const user = localStorage.getItem('userId');
  	const accessToken = localStorage.getItem('accessToken');
  	const userName = localStorage.getItem('username');
  	const role = localStorage.getItem('role');
  	
  //	alert(user);

    	if (user && accessToken && userName && role) {
    		
    		//alert(accessToken);
       		return { 
				Authorization: 'Bearer ' + accessToken }; // for Spring Boot back-end
     		
			// return { 'x-access-token': user.accessToken };       // for Node.js Express back-end
    	} 
		else {
      		return {};
    		}
	}
	
function OnSignOut()
{

	localStorage.setItem("accessToken", "");
	localStorage.setItem("role", "");
	localStorage.setItem("username", "");
	localStorage.setItem("userId", "");

	window.location.replace('login');
	
}
