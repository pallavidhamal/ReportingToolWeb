$(document).ready(function () {
	
	// getting total value
	 $.ajax({
		    type: 'GET',
		    url: server_url + `report/getTotalValueOrdersToBeCancelledReportINR`,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      console.log("tto",response);
	          $('#totalVal').text(response.payload.po_relcan_lacs);
		    },
		    error: function (error) {
		      console.log(error)
		    }
		  })
			
	// Getting orders to be cancelled list data
	$.ajax({
	    type: 'GET',
	    url: server_url + `report/getOrdersToBeCancelledReport`,
	    //url: 'http://192.168.0.212:8081/inventoryApi/api/v1/report/getOrdersToBeCancelledReport',
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	      $('.loaderwrap').hide(); $('.spinner').hide();
	      
	      var orderTable = $('#ordersToBeCanceled').DataTable({
				"destroy": true,
				"order": [[6, 'desc']],
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'ordersToBeCanceled',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel',
			           exportOptions: {
			        	   columns: ':not(:last-child)'
			           }
			         },
			       ],
			    columns: [
			        { data: 'mat_code' },
			        { data: 'mat_Desc' },
			        { data: 'uom' },
			        { data: 'unit_price' },
			        { data: 'po_relcan_units' },
			        { data: 'po_relcan_lacs' },
					//	{data: 'sortcolor'},
			        { 
			        	data: null,
			        	render: function (data,type,row) {
			        		if(data.sortcolor === '3YELLOW'){
			        			var action = `<span class='yellow-dot'></span> Yellow`;
			        		}else if(data.sortcolor === '1BLUE'){
			        			var action = `<span class='blue-dot'></span> Blue`;
			        		}else if(data.sortcolor === '5ORANGE'){
			        			var action = `<span class='orange-dot'></span> Orange`;
			        		}else if(data.sortcolor === '6RED'){
			        			var action = `<span class='red-dot'></span> Red`;
			        		}else if(data.sortcolor === '2GREEN'){
			        			var action = `<span class='green-dot'></span> Green`;
			        		}else if(data.sortcolor === '4BROWN'){
			        			var action = `<span class='brown-dot'></span> Brown`;
			        		}
			        		
			    			return action;
			    		}
			      },
			      { data: 'eoq' },
			      { data: 'safety_factor' },
			        { 
			        	data: null,
			        	render: function (data,type,row) {
			    				var mat_code = data.mat_code;
			    				var action = `<a class="details-btn" id=${mat_code}>Details</a> <a class="podetails-btn" id=${mat_code}>PO Details</a>`;
			    				return action;
			    		}
			        },
			        { data: 'cur_inv_days' },
			        { data: 'cur_inv_units' },
			        { data: 'last_rcpt_date' },
			        { data: 'last_rcpt_qty' },
			        { data: 'last_issue_date' },
			        { data: 'last_issue_qty' },
			        { data: 'recqty_by_max_moeq' },
			        { data: 'issued_qty' },
			        { data: 'days_after_issue' },
			        { data: 'cur_inv_lacs' },
			        { data: 'current_order_pipeline_units' },
			        { data: 'rate' },
			        { data: 'reg_inter' },
			        { data: 'avgcons_perdayunits' },
			        { data: 'supplier_moq' },
			        { data: 'fs_days' },
			        { data: 'ss_norm_units' },
			        { data: 'ss_norm_units_lacs' },
			        { data: 'max_invnorm_units' },
			        { data: 'max_invnorm_lacs' },
			        { data: 'avg_invnorm_units' },
			        { data: 'orders_piplinenorm_units' },
			        { data: 'orders_piplinenorm_lacs' },
			        { data: 'max_invnorm_plantpipeline_units' },
			        { data: 'cur_orders_pipe_units' },
			        { data: 'cur_orders_pipe_lacs' },
			        { data: 'maxinvnorm_curinv_curpiporders' },
			        { data: 'avg_cons_lacs' },
			        { data: 'maxinvnorm_curinvlacs' },
			        { data: 'leadtime' },
			        { data: 'transtime' },
			    ],
			});
	      
		      $('.details-btn').on('click', function(e) {
		    	  var matId = $(this).attr('id');
		    	  window.location.href=contextPath+`/detailPage?matCode=${matId}`;	
		      })
		      
		      $('.podetails-btn').on('click', function(e) {
		    	  $('.loaderwrap').show(); $('.spinner').show();
		    	  var pomatId = $(this).attr('id');	
		    	  var poData = {
		    			"materialCode": pomatId
		    	  }
		    	  $.post({
		    			url: server_url + "report/getPODetailsForOrdersToBeCancelled",
		    		 	contentType: "application/json",
		    		 	headers: authHeader,
		    			data : JSON.stringify(poData),
		    			success : function(response) {
		    				$('.loaderwrap').hide(); $('.spinner').hide();
		    				console.log(response);
		    				
		    				var orderTable = $('#poDetailsTable').DataTable({
		    					"destroy": true,
		    					"order": [[5, 'desc']],
		    				    "data": response.payload,
		    				    "dom": 'lBfrtip',
		    				    "buttons": [{
		    				           extend: 'excel',
		    				           filename: 'PO_Details',
		    				           title: '',
		    				           text: 'Export to Excel',
		    				           titleAttr: 'Export to Excel',
		    				         },
		    				       ],
		    				    columns: [
		    				    	{ data: 'po_date' },
		    				        { data: 'report_date' },
		    				        { data: 'po_type' },
		    				        { data: 'po_no' },
		    				        { data: 'line_no' },
		    				        { data: 'item' },
		    				        { data: 'current_order_pipeline_units' },
		    				        { data: 'rate' },
		    				        { data: 'currency' },
		    				    ],
		    				});
		    				
		    			},
		    	        error: function (error) {
		    		 		console.log(error);
		    	        }
		    	  });
		    	  $('#poDetailsModal').modal('show');
		      })
	      
			$('.toggle-visible').on('change', function (e) {
		        e.preventDefault();
		 
		        // Get the column API object
		        var column = orderTable.column($(this).attr('data-column'));
		       
		        // Toggle the visibility
		        column.visible(!column.visible());
		    });      
			orderTable.column(7).visible(false);
			orderTable.column(8).visible(false);
			orderTable.column(10).visible(false);
			orderTable.column(11).visible(false);
			orderTable.column(12).visible(false);
			orderTable.column(13).visible(false);
			orderTable.column(14).visible(false);
			orderTable.column(15).visible(false);
			orderTable.column(16).visible(false);
			orderTable.column(17).visible(false);
			orderTable.column(18).visible(false);
			orderTable.column(19).visible(false);
			orderTable.column(20).visible(false);
			orderTable.column(21).visible(false);
			orderTable.column(22).visible(false);
			orderTable.column(23).visible(false);
			orderTable.column(24).visible(false);
			orderTable.column(25).visible(false);
			orderTable.column(26).visible(false);
			orderTable.column(27).visible(false);
			orderTable.column(28).visible(false);
			orderTable.column(29).visible(false);
			orderTable.column(30).visible(false);
			orderTable.column(31).visible(false);
			orderTable.column(32).visible(false);
			orderTable.column(33).visible(false);
			orderTable.column(34).visible(false);
			orderTable.column(35).visible(false);
			orderTable.column(36).visible(false);
			orderTable.column(37).visible(false);
			orderTable.column(38).visible(false);
			orderTable.column(39).visible(false);
			orderTable.column(40).visible(false);
			$('.not-checked').prop('checked', false); 
	      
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