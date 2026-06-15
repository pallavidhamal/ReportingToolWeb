var deleteId;
$(document).ready(function () {
  $.ajax({
    type: "GET",
    url: server_url + "customer/getAll",
    enctype: "multipart/form-data",
    headers: authHeader,
    success: function (response) {
      console.log(response);
      var orderTable = $("#customerMaster").DataTable({
       
        destroy: true,
        data: response.payload,
      	responsive: true,
        dom: 'QBiflrtp',
		
		buttons: [
				{extend : 'excel',
		exportOptions: {
		                columns: [0,1,2,3,4]
		            }	
				
				
			} ,
			
			 {extend : 'print'}],
	
	/*	
        buttons: [
            {
                extend: 'excelHtml5', text: 'Export data to Excel',
            //    title: "Sirius Delivery, IP Scan Task and Program Lead data from " + new Date().toISOString()
                ,
                className: "btn",
                exportOptions: { orthogonal: 'export' }	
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
			
			{ data: "cname" },
          {
            data: function (data, type, dataToSet) {
              return data.fname + " " + data.lname ;
            },
          },
          /* { data: 'firstName' +'lastName'  },*/
		  { data: "cnameloc" },
          { data: "gsttype" },
          { data: "gstin" },
          { data: "phone" },

          {
            data: null,
            render: function (data, type, row) {
              var id = data.id;
              var action;
              console.log(data.isDeleted);
               action = `<a class="badge bg-theme-bg-1 text-white text-[12px] editCustomerbtn" id=${id}>Edit</a> <a class="badge bg-theme-bg-2 text-white text-[12px] mx-2  delete-button " id=${id}>`+data.isDeleted+`</a>`;
              
              return action;
            },
          },
        ],
      });
    },
    error: function (error) {
     ajaxerrormsg(error);
    },
  });
  // edit button
  // $(".editCustomerbtn").click(function(){
  $("#customerMaster").on("click", ".editCustomerbtn", function () {
    var editId = $(this).attr("id");
  //  localStorage.setItem("dataId", editId);

   // window.location.href = contextPath + `/editCustomer`;
    window.location.href = contextPath+ `editCustomer?id=`+editId;
  });

  //DELETE modal button , modal call
  //$(".deleteCustomerbtn").click(function(){
  /*$("#customerMaster").on("click", ".deleteCustomerbtn", function () {
    deleteId = $(this).attr("id");
    console.log("deleteID-" + deleteId);
    $("#delCustomer").modal("show");
  });*/

  // Delete api call
  $("#customerDel").on("click", function (e) {
    console.log("in click " + deleteId);
    $.ajax({
      type: "GET",
      url:
        server_url +
        `customerMaster/deleteCustomerInfoDetailsByCustomerId/${deleteId}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        console.log("API CALLING OF DELETE");
        $("#success_block").empty();
        $("#success_block").show();
        $("#success_block").append("Customer Deleted!");
        setTimeout(function () {
          $("#success_block").hide();
        }, 3000);
        setTimeout(function () {
          location.reload(true);
        }, 500);
        //location.reload(true);
      },
      error: function (error) {
       ajaxerrormsg(error);
      },
    });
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
					url: server_url + `customer/delete/${deleteId}`,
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
							 $( "#success_block").append('Customer active/inactive Successfully !');
						setTimeout(function(){ $("#success_block").hide(); }, 1000);
							
						}
						setTimeout(function(){location.reload(true); }, 1000);
					},
			        error: function (error) {
		            	ajaxerrormsg(error);
				}
			});	
	    }
    })
 });
  
  
  
  
  
});
