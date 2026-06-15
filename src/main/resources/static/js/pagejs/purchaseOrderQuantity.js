$(document).ready(function () {
	
	
	$.ajax({
	    type: 'GET',
	    url: server_url + "report/getMaxReportDateFromRmTable",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	      console.log("date r", response);
	      let splitVal = response.payload.report_date.split("-");
	      let day = splitVal[0];
	      let month = splitVal[1];
	      let year = splitVal[2];
	      let setVal = year + "-" + month + "-" + day
	      $("#reportDate").val(setVal);
	    },
	    error: function (error) {
	      console.log("err 2=",error)
	      ajaxerrormsg(error);
	    }
	  })
	  
	var reportYesterdayDate = new Date();
	reportYesterdayDate.setDate(reportYesterdayDate.getDate() - 1);

	var reportFormatYesterday =  reportYesterdayDate.getFullYear() + '-' + ("0" + (reportYesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + reportYesterdayDate.getDate()).slice(-2);
	//$("#reportDate").val(reportFormatYesterday);
	console.log("reportFormatYesterday = ",reportFormatYesterday);
	
	// call api by default date on page load
	loadPOQreport(reportFormatYesterday);
	
	
	
	// Getting material dropdown list data 
	$.ajax({
	    type: 'GET',
	    url: server_url + "materialInfoData/getAllMaterialInfo",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	    	 $('#materialCodeVal').append(` <option value="All">All</option>`)
	      for(i = 0; i < response.payload.length; i++ ) {
	    	  $('#materialCodeVal').append(` <option value=${response.payload[i].materialCode}>${response.payload[i].materialCode}</option>`)
	      }
	      $('#materialCodeVal').val('All');
	      $('#materialCodeVal').selectize({
	  			sortField: 'text'
	  		});
	    },
	    error: function (error) {
	      console.log(error)
	      ajaxerrormsg(error);
	    }
	  })
	  
	  // on submit click get data
	$('#poqSubmit').on('click', function(){
		$('.loaderwrap').show(); $('.spinner').show();
		var reportDt = $('#reportDate').val();
		var materialCodeValue = $('#materialCodeVal').val();
		loadPOQreport(reportDt, materialCodeValue);
	});
	
	// Getting poq list data
	function loadPOQreport(reportDate, materialCodeVal = "All"){
		var poq_form_data={
				"fromdt": reportDate,
				"materialCode": materialCodeVal
			}
	
		$.post({
			url: server_url + "currentOrdersPipelineDetailsExcel/getCurrentOrdersInPipelineDetailsByDateRange",
		 	contentType: "application/json",
		 	headers: authHeader,
			data : JSON.stringify(poq_form_data),
			success : function(response) {
				// hide loader
				$('.loaderwrap').hide(); $('.spinner').hide();
				// console.log("r",response);
				var orderTable = $('#poq').DataTable({
					"destroy": true,
				    "data": response.payload,
				    "dom": 'lBfrtip',
				    "buttons": [{
				           extend: 'excel',
				           filename: 'purchaseOrderQuantity',
				           title: '',
				           text: 'Export to Excel',
				           titleAttr: 'Export to Excel',
				          /* exportOptions: {
				        	   columns: ':not(:last-child)'
				           }*/
				         },
				       ],
				    columns: [
				    	{ data: 'po_date' },
				        { data: 'po_type' },
					    { data: 'po_no' },
					    { data: 'line_no' },
					    { data: 'item' },
				        { data: 'current_order_pipeline_units' },
				        { data: 'rate' },
				        { data: 'currency' },
				        { data: 'report_date' },
//				        { 
//				        	data: null,
//				        	render: function (data,type,row) {
//				    			var id = data.materialInfoId;
//			    				var action = `<a class="details-btn" id=${data.orderId}>Details</a>`;
//				    				return action;
//				    		}
//				        },
				    ],
				});
			},
	        error: function (error) {
		 		console.log(error);
		 		ajaxerrormsg(error);
			}
		})
	}
})
	