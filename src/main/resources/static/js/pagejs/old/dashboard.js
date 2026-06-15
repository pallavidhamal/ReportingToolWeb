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
	      $('.yesterdayDate').text(response.payload.report_date);
	    },
	    error: function (error) {
	      console.log("err 2=",error)
	    }
	  })
	
	var redandgreyloader = false;
	var blueloader = false;
	
	var loaderinterval = setInterval(function() {
		if(chartdivmainloaderval === true && chartdivtwoloader === true && chartdivloader === true && redandgreyloader === true && blueloader === true){
			$('.loaderwrap').hide(); $('.spinner').hide();
			clearInterval(loaderinterval);
		}else{
			$('.loaderwrap').show(); $('.spinner').show();
		}
	}, 1000);
	
	
	// setting yesterday date on input type date
	var yesterdayDate = new Date();
	yesterdayDate.setDate(yesterdayDate.getDate() - 0);
	var sevenDate = new Date();
	sevenDate.setDate(sevenDate.getDate() - 6);
	
	var dateFormat =  yesterdayDate.getFullYear() + '-' + ("0" + (yesterdayDate.getMonth() + 1)).slice(-2) + '-' + ("0" + yesterdayDate.getDate()).slice(-2);
	var dateFormatSeven =  sevenDate.getFullYear() + '-' + ("0" + (sevenDate.getMonth() + 1)).slice(-2) + '-' + ("0" + sevenDate.getDate()).slice(-2);
	
	$('#chartdivmainStartdate').val(dateFormatSeven);
	$('#chartdivmainEndDate').val(dateFormat);
		  
	var yesterdayDate = ("0" + yesterdayDate.getDate()).slice(-2) + '-' + ("0" + (yesterdayDate.getMonth() + 1)).slice(-2) + '-' + yesterdayDate.getFullYear();
	// $('.yesterdayDate').text(yesterdayDate);
	
	getChartDataOnLoad(dateFormatSeven, dateFormat);
	
	//console.log("authHeader ---", authHeader);
		
	// loading Focus Product Grey Red data
	 $.ajax({
		    type: 'GET',
		    url: server_url + "report/getFocusedProductsListRedAndGrey",
		   // url: 'http://192.168.0.212:8081/inventoryApi/api/v1/report/getFocusedProductsListRedAndGrey',
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	//console.log("res gr=", response);
		    	redandgreyloader = true;
		      $('#focusedProduct1').DataTable({
		  	    "data": response.payload,
		  	    "destroy": true,
		  	    "order": [[5, 'asc']],
		  	    "pageLength" : 5,
		        "lengthMenu" : [[5, 10, 20], [5, 10, 20]],
		  	    "dom": 'lBfrtip',
		  	    "buttons": [{
		  	           extend: 'excel',
		  	           filename: 'focusedProductRedOrBlack',
		  	           title: '',
		  	           text: 'Export to Excel',
		  	           titleAttr: 'Export to Excel'
		  	         },
		  	       ],
		  	    columns: [
			  	      { 
				        	data: null,
				        	render: function (data,type,row) {			    				
				    			return `<a class="dashboardTableLink" id=${data.mat_code}>${data.mat_code}</a>`;
				    		}
				      },
		  	          { data: 'mat_Desc' },
		  	          { data: 'uom' },
		  	          { data: 'unit_price' },
		  	        { data: 'cur_inv_units' },
		  	          { data: 'cur_inv_days' },
			  	      { 
				        	data: null,
				        	render: function (data,type,row) {
				        		if(data.color === 'ORANGE'){
				        			var action = `<span class='orange-dot'></span> Orange`;
				        		}else{
				        			var action = `<span class='red-dot'></span> Red`;
				        		}
				    				
				    				return action;
				    		}
				      },
		  	    ],
		  	});
		      
		      $('.dashboardTableLink').on('click', function(e) {
		    	  var matId = $(this).attr('id');
		    	  window.location.href=contextPath+`/detailPage?matCode=${matId}`;	
		      })
		  	
		    },
		    error: function (error) {
		      console.log(error);
		      if (error.responseJSON != undefined) {
		    	  console.log("undefined");
		      } else {
		    	  console.log("Server Error! Please contact administrator");
		      }
		    }
	})
	
	
	// loading Focus Product Blue data
	 $.ajax({
		    type: 'GET',
		    url: server_url + "report/getFocusedProductsListBlue",
		   // url: 'http://192.168.0.212:8081/inventoryApi/api/v1/report/getFocusedProductsListBlue',
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		    	blueloader = true;
		      $('#focusedProduct2').DataTable({
		  	    "data": response.payload,
		  	    "destroy": true,
		  	    "order": [[5, 'desc']],
		  	    "pageLength" : 5,
		        "lengthMenu" : [[5, 10, 20], [5, 10, 20]],
		  	    "dom": 'lBfrtip',
		  	    "buttons": [{
		  	           extend: 'excel',
		  	           filename: 'focusedProductBlue',
		  	           title: '',
		  	           text: 'Export to Excel',
		  	           titleAttr: 'Export to Excel'
		  	         },
		  	       ],
		  	    columns: [
		  	    	{ 
			        	data: null,
			        	render: function (data,type,row) {			    				
			    			return `<a class="dashboardTableLink" id=${data.mat_code}>${data.mat_code}</a>`;
			    		}
			        },
		  	        { data: 'mat_Desc' },
		  	        { data: 'uom' },
		  	        { data: 'unit_price' },
		  	        { data: 'cur_inv_units' },
			        { data: 'cur_inv_days' },
		  	      { 
			        	data: null,
			        	render: function (data,type,row) {
			    				var action = `<span class='blue-dot'></span> Blue`;
			    				return action;
			    		}
			      },
		  	    ],
		  	  });
		      $('.dashboardTableLink').on('click', function(e) {
		    	  var matId = $(this).attr('id');
		    	  window.location.href=contextPath+`/detailPage?matCode=${matId}`;	
		      })
		    },
		    error: function (error) {
		      console.log(error);
		      if (error.responseJSON != undefined) {
		    	  console.log("undefined");
		      } else {
		    	  console.log("Server Error! Please contact administrator");
		      }
		    }
	})

});