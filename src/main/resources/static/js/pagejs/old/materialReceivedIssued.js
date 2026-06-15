$(document).ready(function () {
	$('.loaderwrap').hide(); $('.spinner').hide();
		
	$.ajax({
	    type: 'GET',
	    url: server_url + `report/getMaterialReceivedAndIssued`,
	   // url: 'http://192.168.0.212:8081/inventoryApi/api/v1/report/getMaterialReceivedAndIssued',
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	      $('.loaderwrap').hide(); $('.spinner').hide();
	      console.log(response);
	      
	      var orderTable = $('#materialReceivedIssued').DataTable({
				"destroy": true,
				"order": [[8, 'desc']],
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'MaterialReceivedIssued',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel'
			         },
			       ],
			    columns: [
			        { data: 'mat_code' },
			        { data: 'mat_Desc' },
			        { data: 'uom' },
			        { data: 'last_rcpt_qty' },
			        { data: 'last_rcpt_date' },
			        { data: 'last_issue_qty' },
			        { data: 'last_issue_date' },
			        { data : 'recqty_by_max_moeq'},
			        { data: 'issued_qty'},
			        { data: 'days_after_issue'}
			    ],
			});
	      	      	      
	    },
	    error: function (error) {
	      console.log(error)
	      if (error.responseJSON != undefined) {
	    	  console.log("error undefined");
	      } else {
	    	  console.log("Server Error! Please contact administrator");
	      }
	    }
	  })
	  	
})