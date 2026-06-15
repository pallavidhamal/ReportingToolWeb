$(document).ready(function () {
	
	var role=localStorage.getItem('role')
	
	if(role=="AC")
	{
	//$("#menuDash").remove();
	$("#menuMasters").remove();
	$("#menuPurchase").remove();
	$("#menuReports").remove();
	
	}
})