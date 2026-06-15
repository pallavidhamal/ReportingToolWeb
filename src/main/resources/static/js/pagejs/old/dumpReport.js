$(document).ready(function () {
	console.log("Dump report js loaded");
	$('.loaderwrap').hide(); $('.spinner').hide();
	$('#dumpSubmit').on('click', function(e){
		e.preventDefault();
		
		if(NotAllowedNullVal($("#dumpDate"), "Date", "#error_block")){
			$('.loaderwrap').show(); $('.spinner').show();
			var dumpData = {
				"reportDate": $('#dumpDate').val()
			}
			$.post({
				url: server_url + "DumpData/getDumpDataByDate",
				//url: 'http://43.230.200.23:8080/inventoryApi/api/v1/DumpData/getDumpDataByDate',
			 	contentType: "application/json",
			 	headers: authHeader,
				data : JSON.stringify(dumpData),
				success : function(response) {
					$('.loaderwrap').hide(); $('.spinner').hide();
					console.log("res", response);
					window.open(response.payload.fpath);
					//window.open('http://43.230.200.23:8080/uploads/Dump_Data0.13803958592253496.xls');
					//window.open(response.payload.fpath);
				},
		        error: function (error) {
		        	$('.loaderwrap').hide(); $('.spinner').hide();
			 		console.log("e=",error);
			 		//console.log("err",error.responseJSON.errors.details); 
			 		errorBlock("#error_block", error.responseJSON.errors.details);
				}
			});
			
		}
	})
})