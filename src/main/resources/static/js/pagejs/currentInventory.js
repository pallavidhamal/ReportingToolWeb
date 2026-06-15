$(document).ready(function () {
			
	$.ajax({
	    type: 'GET',
	    url: server_url + "inventory/get",
	  //  enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    console.log(response)	      
	      
	      var orderTable = $('#ProductCategoryMaster').DataTable({
				destroy: true,
			    data: response.payload,
			    responsive: true,
                dom: 'QBiflrtp',
				buttons: [
						{extend : 'excel',
						 exportOptions: { columns: [0,1,2] }	
						} ,
					 	{extend : 'print'}
					],
				columnDefs: [{
				    "targets": '_all',
				    "defaultContent": ""
				}],		    
			    columns: [
					{ data: 'rawmaterialresponsedto.name' },
			    	{ data: 'invcount'},
			        { data: 'status' },
			    ],
			});
		    
	    },
	    error: function (error) {
	      console.log(error)
	      ajaxerrormsg(error);
	      
	    }
	  })
  });
  