$(document).ready(function () {
	
	
	getInventory("All","All");
	
	function getProductCategory() {
    //service get api
    $.ajax({
      type: "GET",
      url: server_url + `category/get`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {

        for (i = 0; i < response.payload.length; ++i) {
          $(".productCategory").append(
            `<option value="${response.payload[i].id}">${response.payload[i].name}</option>`
          );
        //  optionsData =   optionsData + `<option value="${response.payload[i].id}">	${response.payload[i].name}</option>`;
          // console.log("serviceName optionsData", optionsData);
        }
		$("#productCategory").select2();
        //console.log("service dropdown");
        //  console.log("re", response);
      },
      error: function (error) {
        console.log(error);
        ajaxerrormsg(error);
      },
    });
  }
  
  
  function getProductByCategory(categoryId) {
	
	/*if(categoryId=="All")
	{*/
		$("#product").empty();
		$(".product").append(
            `<option value="All">All</option>`
          );
/*	}
	else
	{
	*/
    $.ajax({
      type: "GET",
      url: server_url + `category/get/${categoryId}`,
      enctype: "multipart/form-data",
      headers: authHeader,
      processData: false,
      contentType: false,
      data: null,
      success: function (response) {
        //row append
		console.log("cat products",response.payload.categoryProductResponseDto);

        for (i = 0; i < response.payload.categoryProductResponseDto.length; ++i) {
			console.log("cat products",response.payload.categoryProductResponseDto[i].name);			
			console.log("cat products",response.payload.categoryProductResponseDto[i].id);

			$(".product").append(
            `<option value="${response.payload.categoryProductResponseDto[i].id}">${response.payload.categoryProductResponseDto[i].name}</option>`
          );
        }
        
        $("#product").select2();

      },
      error: function (error) {
        console.log(error);
        ajaxerrormsg(error);
      },
    });
    //}
  }
  
  getProductCategory();
	
	
$(document).on("change", ".productCategory", function () {
 
 $("#product").empty();
  getProductByCategory($(this).val());
 	getInventory($(this).val(),"All");
   
 
 
  });
	
	
	$(document).on("change", ".product", function () {
 
 	getInventory($("#productCategory").val(),$(this).val());
 
  });
	
	function getInventory(catId,productId)
	{
		
		
	 $.ajax({
    type: "GET",
    
   url: server_url + `inventory/get/${catId}/${productId}`,
    
    enctype: "multipart/form-data",
    headers: authHeader,
    processData: false,
    contentType: false,
    data: null,
    success: function (response) {
      console.log(response);
      var orderTable = $("#invetoryReport").DataTable({
		
	/*	layout: {
        top1: 'searchPanes'
    },
    language: {
        searchPanes: {
            emptyPanes: 'There are no panes to display. :/'
        }
    },*/
		
        destroy: true,
        data: response.payload,
        //dom: "lBfrtip",
        layout: {
        topStart: {
            //buttons: ['copy', 'excel', 'pdf', 'colvis']
            buttons: ['excel', 'colvis']
        }
    },
        "columnDefs": [{
    "targets": '_all',
    "defaultContent": ""
	}
	,
	 {
		        targets: [3,5],
		        className: 'dt-body-right'
		    }
		    
	],
	
	
	
        buttons: [
          {
            extend: "excel",
            filename: "invetoryReport",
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
          { data: "product" },
          { data: "invCount" },
          { data: "uom" },
          { data: "productNorm" },
          
          // { data: "status" },
           {
			data : null,
            	render: function (data,type,row) {
					var action;
				        		if(data.status === 'SAFE'){
				        			
				        			action = `<span class="badge rounded-pill bg-success">SAFE</span>`;
				        			
				        		}else if((data.status === 'STOCKOUT') || (data.invCount === 0)){
				        			 
				        			 action = `<span class="badge rounded-pill bg-danger">STOCKOUT</span>`;
				        		}
				        		else if(data.status === 'EXCESS'){
									
				        			 action = `<span class="badge rounded-pill bg-info">EXCESS</span>`;
				        			 
				        		}
				        		else if(data.status === 'ABOUT_TO_STOCKOUT'){
									
				        			 action = `<span class="badge rounded-pill bg-warning ">ABOUT_TO_STOCKOUT</span>`;
				        		}
				    				
				    				return action;
				    		}
           
           }
           
         // { data: "" },
          //  { data: "balance" },

         /* {
            data: null
           render: function (data, type, row) {
              var id = data.invoiceID;
              var Cid = data.customerID;
              var invoiceNum = data.invoiceNo;
              var payStatus = data.paymentStatus;
              var action = `<a class="details-btn invoiceEditwbtn" id=${id}>Edit</a> 
										 <a class="details-btn  delete-btn  mt-4 deleteInvoiceBtn " name=${invoiceNum}  id=${Cid}>Delete</a>
										 <a class="details-btn journalbtn" id=${id}>View Journal</a>	`;
              if (payStatus == "Payment Pending") {
                action += `<a class="details-btn   invoicePaymentbtn" id=${id}  >Payment	</a> `;
              }
              return action;
            },
          },*/
        ],
      });


    },
    error: function (error) {
      console.log(error);
      ajaxerrormsg(error);
    },
  });
	
	
}	
	
	
	
	
	
	
	
	
	
	
	
	
	
	/*=================================================================================*/
	/*
	
	// setting date on input type date
	var yesterdayDate = new Date();
	yesterdayDate.setDate(yesterdayDate.getDate() - 0);
	var sevenDate = new Date();
	sevenDate.setDate(sevenDate.getDate() - 6);
	
	var dateFormat =  yesterdayDate.getFullYear() + '-' + ("0" + (yesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + yesterdayDate.getDate()).slice(-2);
	var dateFormatSeven =  sevenDate.getFullYear() + '-' + ("0" + (sevenDate.getMonth() + 1)).slice(-2) + '-' + ("0" + sevenDate.getDate()).slice(-2);
	
	$('#customerDropdown').append(`<option value="All">All</option>`);
	$('#customerStartDate').val(dateFormatSeven);
	$('#customerEndDate').val(dateFormat);
	 
	
	 // customer dropdown from api
	 $.ajax({
		    type: 'GET',
		    url: server_url + 'customerMaster/getAllCustomerInfoDetails',
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      console.log(response);
		      for ( i = 0; i < response.payload.length; ++i ) {
		          $('#customerDropdown').append(`
		              <option value=${response.payload[i].customerId}>${response.payload[i].companyName}</option>
		          `   
		        );
		      }
		      loadInvoice($('#invoiceType').val(), $('#customerDropdown').val(), $('#customerStartDate').val(), $('#customerEndDate').val());
		    },
		    error: function (error) {
		      console.log(error);
		    }
	 })
	 
	 
	 // filter submit
	 $('#invoiceFilterSubmit').on('click', function(){
		 loadInvoice($('#invoiceType').val(), $('#customerDropdown').val(), $('#customerStartDate').val(), $('#customerEndDate').val());
	 })

		  
	 // loading datatable function
	 function loadInvoice(type, customer, sDate, eDate){
	      		var form_data={
	    		  	"customerID": customer,
	    		  	"amountPendingFlag": type,
	    		    "startDate": sDate,
	    		    "endDate": eDate
	    		}
	    		console.log(form_data);
	      		
	      		// Invoice datatable api
	    		$.post({
	    			url: server_url + "reports/generateReportForInvoicePendingAndPaidAmountByDateRange",
	    		 	contentType: "application/json",
	    		 	headers: authHeader,
	    			data : JSON.stringify(form_data),
	    			success : function(response) {
	    				console.log("Calling",response);
	    				var orderTable = $('#paidInvoiceReport').DataTable({
	    					"destroy": true,
	    				    "data": response.payload,
	    				    "dom": 'lBfrtip',
	    				    "buttons": [{
	    				           extend: 'excel',
	    				           filename: 'paidInvoiceReport',
	    				           title: '',
	    				           text: 'Export to Excel',
	    				           titleAttr: 'Export to Excel',
	    				           exportOptions: {
	    				        	   //columns: ':not(:last-child)'
	    				           }
	    				         },
	    				       ],
	    				    columns: [
	    				        { data: 'customerCompanyName' },
	    				        { data: 'customerInvoiceNo' },
	    				        { data: 'invoiceDate' },
	    				        { data: 'gstnumber' },
	    				        { data: 'subtotal' },
	    				        { data: 'cgstamount' },
	    				        { data: 'sgstamount' },
	    				        { data: 'igstamount' },
	    				        { data: 'customerInvoiceAmount' },
	    				        { data: 'amountPendingFlag' },
	    				       
	    				         { 
	    				        	data: null,
	    				        	render: function (data,type,row) {
	    				    			var id = data.customerId
	    				    			;
	    			    				var action = `<a class="details-btn editCustomerbtn" id=${id}>Edit</a>`;
	    				    				return action;
	    				    		}
	    				        },
	    				    ],
	    				});	
	    			},
	    	        error: function (error) {
	    		 		console.log(error);
	    		}
	    	});
		
	 }
	*/
	 	
})