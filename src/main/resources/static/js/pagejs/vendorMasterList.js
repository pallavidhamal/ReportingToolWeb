var deleteId ;
$(document).ready(function () {
			
	$.ajax({
	    type: 'GET',
	    url: server_url + "vendarMaster/getAll",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    	console.log(response)	      
	     	var orderTable = $('#vendorMaster').DataTable({
				"destroy": true,
			    "data": response.payload,
			  	responsive: true,
                dom: 'QBiflrtp',
				
				buttons: [
							{extend : 'excel',
							exportOptions: {
					                			columns: [0,1,2,3,4]
					        		    	}	
							} ,
						
						 	{extend : 'print'}
						],
				
				
				
              /*  buttons: [
                    {
                        extend: 'excelHtml5', text: 'Export data to Excel',
                    }
                ],*/
		       /* layout: {
			        topStart: {
			            //buttons: ['copy', 'excel', 'pdf', 'colvis']
			            buttons: ['excel', 'colvis']
			        }
			    },*/
				columnDefs: [{
				    "targets": '_all',
				    "defaultContent": ""
				}],	    
			    columns: [
					{ data: 'companyName' },
			    	{ "data": function (data, type, dataToSet) {
				        return data.vendorFirstName +" " +data.vendorLastName;
				    }},
			       /* { data: 'vendorFirstName' +'vendorLastName'  },*/
			        { data: 'gstRegistrationNo' },
			        { data: 'gstin' },
			        { data: 'vendorContactNo' },
			        { data: null,
			        	render: function (data,type,row) {
			    			var id = data.vendorID;
		    				var action = `<a class="badge bg-theme-bg-1 text-white text-[12px] editVendorbtn" id=${id}>Edit</a> <a class="badge bg-theme-bg-2 text-white text-[12px] mx-2  delete-button " id=${id}>`+data.isDeleted+`</a>`;
			    				return action;
			    		}
			        },
			    ],
			});
		    
	    },
	    error: function (error) {
	      console.log(error)
	    }
	  })
});		
			
$("#vendorMaster").on('click',".editVendorbtn", function(){
	var editId = $(this).attr('id');
//		localStorage.setItem("dataId", editId);
	window.location.href = contextPath+ `editVendor?id=`+editId;
          
});
		         
	
$(document).on("click", ".delete-button", function () {
    	
	var deleteId = $(this).attr('id');
	console.log("deleteId"+deleteId);
    	
    swal({
	    text: "Are you sure, please confirm?",
	    buttons: [
	     'Cancel',
	      'Ok'
	    
		],
	  }).then(function (isConfirm) {
			if(isConfirm){
	    	
				$.ajax({
					url: server_url + `vendarMaster/delete/${deleteId}`,
				 	contentType: "application/json",
				 	type:'GET',
				 	headers: authHeader,
					data :null,
					success : function(response) {
						console.log("i am in success");					
						console.log("response" ,response);
						
						if(response.status == "OK") {
							//location.reload(true);
					    	 $( "#success_block").empty();
							 $( "#success_block").show();
							 $( "#success_block").append('Vendor active/inactive Successfully !');
						setTimeout(function(){ $("#success_block").hide(); }, 1000);
							
						}
						setTimeout(function(){location.reload(true); }, 1000);
					},
			        error: function (error) {
		            console.log(error);
		       		 ajaxerrormsg(error);
				}
			});	
	    }
    })
 });