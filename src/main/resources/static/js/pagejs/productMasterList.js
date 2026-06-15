var deleteId;
$(document).ready(function () {
	

	
  $.ajax({
    type: "GET",
    url: server_url + "categoryProduct/getAll",
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
		
		console.log("response.payload",response.payload)
	
		
     $("#productMaster").DataTable({
        destroy: true,
        data: response.payload,
       // dom: "lBfrtip",
        
         layout: {
					        topStart: {
					            //buttons: ['copy', 'excel', 'pdf', 'colvis']
					            buttons: ['excel', 'colvis']
					        }
					    },
				 "columnDefs": [{
				    "targets": '_all',
				    "defaultContent": ""
					}],		
        
        buttons: [
          {
            extend: "excel",
            filename: "productMaster",
            title: "",
            text: "Export to Excel",
            titleAttr: "Export to Excel",
            exportOptions: {
              columns: ":not(:last-child)",
            },
          },
        ],
        columns: [
          { data: "category" },
          { data: "name" },
          { data: "hsn" },
          { data: "uom" },
          { data: "price" },
          { data: "norm" },
          { data: "gst" },

          {
            data: null,
            render: function (data, type, row) {
              var id = data.id;
              var action = `<a class="details-btn editProductbtn" id=${id}>Edit</a> <a class="details-btn delete-button" id=${id}>`+data.isDeleted+`</a>`;
              return action;
            },
          },
        ],
      });
    },

    error: function (error) {
      console.log(error);
      ajaxerrormsg(error);
    },
  });
 
});


$("#productMaster").on("click", ".editProductbtn", function () {
    var editId = $(this).attr("id");
 //   localStorage.setItem("dataId", editId);

  //  window.location.href = contextPath + `/editExpenseCategory`;
window.location.href = contextPath+ `editProduct?id=`+editId;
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
					url: server_url + `categoryProduct/delete/${deleteId}`,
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
							 $( "#success_block").append('Product active/inactive Successfully !');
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
   				 


