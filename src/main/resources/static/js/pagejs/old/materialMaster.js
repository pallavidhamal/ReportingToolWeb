$(document).ready(function () {
			
	// Getting material list data
	$.ajax({
	    type: 'GET',
	    url: server_url + "materialInfoData/getAllMaterialInfo",
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	      $('.loaderwrap').hide(); $('.spinner').hide();
	      
	      var orderTable = $('#materialMaster').DataTable({
				"destroy": true,
			    "data": response.payload,
			    "dom": 'lBfrtip',
			    "buttons": [{
			           extend: 'excel',
			           filename: 'materialMaster',
			           title: '',
			           text: 'Export to Excel',
			           titleAttr: 'Export to Excel',
			           exportOptions: {
			        	   columns: ':not(:last-child)'
			           }
			         },
			       ],
			    columns: [
			        { data: 'materialCode' },
				    { data: 'materialDescription' },
				    { data: 'unitOfMeasurementValue' },
				    { data: 'regularIntermediate' },
			        { data: 'keptInStock' },
			        { data: 'readilyAvailable' },
			        { data: 'averagePerDayUnits' },
			        { data: 'leadTime' },
			        { data: 'transTime' },
			        { data: 'supplierMOQ' },
			        { data: 'eoq' },
			        { data: 'safetyFactory' },
			        { data: 'itemCategory' },
			        { 
			        	data: null,
			        	render: function (data,type,row) {
			    			var id = data.materialInfoId;
		    				var action = `<a class="details-btn editMaterialbtn" id=${id}>Edit</a> <a class="delete-btn mt-4 deleteMaterialbtn" id=${id}>Delete</a>`;
			    				return action;
			    		}
			        },
			    ],
			});
	      
	    // Delete api call
	      $(".deleteMaterialbtn").click(function(){
		  	var deleteId = $(this).attr('id');
		  	$.ajax({
			    type: 'GET',
			    url: server_url + `materialInfoData/deleteMaterialInfoRecordById/${deleteId}`,
			    enctype: 'multipart/form-data',
			    headers: authHeader,
			    processData: false,
			    contentType: false,
			    data: null,
			    success: function (response) {
			      location.reload(true);
			    },
			    error: function (error) {
			      console.log(error);
			      if (error.responseJSON != undefined) {
			    	  console.log("error");
			      } else {
			    	  console.log("error");
			      }
			    }
			  })
	      })
	      
	    //EDIT MODAL
	  	$(".editMaterialbtn").click(function(){
	  		var editId = $(this).attr('id');
	  		 $.ajax({
				    type: 'GET',
				    url: server_url + `materialInfoData/getMaterialInfoById/${editId}`,
				    enctype: 'multipart/form-data',
				    headers: authHeader,
				    processData: false,
				    contentType: false,
				    data: null,
				    success: function (response) {
				    	console.log("re", response);
				      $('#materialCodeEdit').val(response.payload.materialCode);
				      $('#materialDescriptionEdit').val(response.payload.materialDescription);
				      $('#uomEdit').val(response.payload.unitId);
				      $('#ReInEdit').val(response.payload.regularIntermediate);
				      $('#stoEdit').val(response.payload.keptInStock);
				      $('#avaEdit').val(response.payload.readilyAvailable);
				      $('#AvgUniEdit').val(response.payload.averagePerDayUnits);
				      $('#LeaTimEdit').val(response.payload.leadTime);
				      $('#TraTimEdit').val(response.payload.transTime);
				      $('#moqEdit').val(response.payload.supplierMOQ);
				      $('#eoqEdit').val(response.payload.eoq);
				      $('#safeEdit').val(response.payload.safetyFactory);
				      $('#fsDaysEdit').val(response.payload.fsDays);
				      $('#ssNormUnitsEdit').val(response.payload.ssNormUnits);
				      $('#hiddenEdit').val(response.payload.materialInfoId);
				      $('#categoryEdit').val(response.payload.itemCategory);
				    },
				    error: function (error) {
				      console.log(error);
				      if (error.responseJSON != undefined) {
				    	  console.log("error");
				      } else {
				    	  console.log("error");
				      }
				    }
				  })
	  		
	  		
	          $("#editMaterial").modal('show');
	      });
	  	//EDIT MODAL
	      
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
	
	
	  // loading unit of measure value
	   $.ajax({
	    type: 'GET',
	    url: server_url + `materialInfoData/getAllUnitOfMeasurementValue`,
	    enctype: 'multipart/form-data',
	    headers: authHeader,
	    processData: false,
	    contentType: false,
	    data: null,
	    success: function (response) {
	      for ( i = 0; i < response.payload.length; ++i ) {
	          $('#uom').append(`
	        	  <option value=${response.payload[i].unitId}>${response.payload[i].unitOfMeasurementValue}</option>
	          `   
	          );
	          $('#uomEdit').append(`
		        	<option value=${response.payload[i].unitId}>${response.payload[i].unitOfMeasurementValue}</option>
		          `   
		      );
	    }
	    },
	    error: function (error) {
	      console.log(error);
	      if (error.responseJSON != undefined) {
	    	  console.log("undefined error");
	      } else {
	    	  console.log("Server Error! Please contact administrator");
	      }
	    }
	  })
	  
	  
	  // getting edit FS days value
	$('.calFSdaysEdit').on('change', function(){
		
		var AvgUniEdit = $('#AvgUniEdit').val();
		var eoqEdit =  $('#eoqEdit').val();
		var moqEdit =  $('#moqEdit').val();
		if(AvgUniEdit != null && eoqEdit != null && moqEdit != null){
			var eoqByAvgUniEdit = (eoqEdit / AvgUniEdit);
			var fsDaysEdit = Math.max(moqEdit, eoqByAvgUniEdit);
			$('#fsDaysEdit').val(fsDaysEdit);
			
		}else{
			$('#fsDaysEdit').val("");
		}
		if(($('#fsDaysEdit').val()) === "Infinity"){
			$('#fsDaysEdit').val("");
		}else if(($('#fsDaysEdit').val()) === "NaN"){
			$('#fsDaysEdit').val("");
		}
		
	})
	
	// getting edit ss norm unit value
	$('.calSSunitsEdit').on('change', function(){
		
		var fsDaysEdit = Number($('#fsDaysEdit').val());
		var LeaTimEdit = Number($('#LeaTimEdit').val());
		var TraTimEdit = Number($('#TraTimEdit').val());
		var safeEdit = Number($('#safeEdit').val());
		var AvgUniEdit = Number($('#AvgUniEdit').val());
		if(fsDaysEdit != null && LeaTimEdit != null && TraTimEdit != null && safeEdit != null && AvgUniEdit != null){
			var ssCompareValEdit = (((LeaTimEdit + TraTimEdit) * AvgUniEdit) * safeEdit);
			var ssNormsUnitsEdit = Math.min(fsDaysEdit, ssCompareValEdit);
			$('#ssNormUnitsEdit').val(ssNormsUnitsEdit);
		}else{
			$('#ssNormUnitsEdit').val("");
		}
	})
	
	
	//edit material form submit
	$("#editMaterialForm").on("submit", function(e){
		e.preventDefault();
		if(NotAllowedNullVal($("#materialCodeEdit"), "Material Code", "#error_block"))
			if(NotAllowedNullVal($("#materialDescriptionEdit"), "Material Description", "#error_block"))
				if(NotAllowedNullVal($("#uomEdit"), "Unit of Measure", "#error_block"))
					if(NotAllowedNullVal($("#AvgUniEdit"), "Average cons per day", "#error_block"))
					if(numberValidation($("#AvgUniEdit").val(), "Average cons per day", "#error_block"))
						if(NotAllowedNullVal($("#LeaTimEdit"), "Lead time in days", "#error_block"))
						if(numberValidation($("#LeaTimEdit").val(), "Lead time in days", "#error_block"))
							if(NotAllowedNullVal($("#TraTimEdit"), "Transaction time in days", "#error_block"))
							if(numberValidation($("#TraTimEdit").val(), "Transaction time in days", "#error_block"))
								if(NotAllowedNullVal($("#moqEdit"), "Supplier MOQ", "#error_block"))
								if(numberValidation($("#moqEdit").val(), "Supplier MOQ", "#error_block"))
									if(NotAllowedNullVal($("#eoqEdit"), "EOQ", "#error_block"))
									if(numberValidation($("#eoqEdit").val(), "EOQ", "#error_block"))
										if(NotAllowedNullVal($("#safeEdit"), "Saftey factor", "#error_block")){
						
						var edit_form_data={
								"materialCode": $('#materialCodeEdit').val(),
								"keptInStock": $('#stoEdit').val(),
								"readilyAvailable": $('#avaEdit').val(),
								"averagePerDayUnits": $('#AvgUniEdit').val(),
								"leadTime": $('#LeaTimEdit').val(),
								"transTime": $('#TraTimEdit').val(),
								"supplierMOQ": $('#moqEdit').val(),
								"eoq": $('#eoqEdit').val(),
								"safetyFactory": $('#safeEdit').val(),
								"regularIntermediate": $('#ReInEdit').val(),
								"materialDescription": $('#materialDescriptionEdit').val(),
								"unitId": $('#uomEdit').val(),
								"materialInfoId": $('#hiddenEdit').val(),
								"ssNormUnits": $('#ssNormUnitsEdit').val(),
								"fsDays": $('#fsDaysEdit').val(),
								"itemCategory": $('#categoryEdit').val()
						}
						$.post({
							url: server_url + `materialInfoData/updateMaterialInfoData`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(edit_form_data),
							success : function(response) {
								console.log("edit", response);
								if(response.status == "OK") {
									location.reload(true);
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
								errmssge=error.responseJSON.status;	
								console.log("Error responseJSON", error.responseJSON);
							}
							else{
					   	  		console.log("Error !!!");
					     	} 
						}
					});
		}
	})
	
	// getting FS days value
	$('.calFSdays').on('change', function(){
		
		var AvgUni = $('#AvgUni').val();
		var eoq =  $('#eoq').val();
		var moq =  $('#moq').val();
		if(AvgUni != null && eoq != null && moq != null){
			var eoqByAvgUni = (eoq / AvgUni);
			var fsDays = Math.max(moq, eoqByAvgUni);
			$('#fsDays').val(fsDays);
			
		}else{
			$('#fsDays').val("");
		}
		if(($('#fsDays').val()) === "Infinity"){
			$('#fsDays').val("");
		}else if(($('#fsDays').val()) === "NaN"){
			$('#fsDays').val("");
		}
		
	})
	
	// getting ss norm unit value
	$('.calSSunits').on('change', function(){
		
		var fsDays = Number($('#fsDays').val());
		var LeaTim = Number($('#LeaTim').val());
		var TraTim = Number($('#TraTim').val());
		var safe = Number($('#safe').val());
		var AvgUni = Number($('#AvgUni').val());
		if(fsDays != null && LeaTim != null && TraTim != null && safe != null && AvgUni != null){
			var ssCompareVal = (((LeaTim + TraTim) * AvgUni) * safe);
			var ssNormsUnits = Math.min(fsDays, ssCompareVal);
			$('#ssNormUnits').val(ssNormsUnits);
		}else{
			$('#ssNormUnits').val("");
		}
	})
	
	//add material form submit
	$("#addMaterialForm").on("submit", function(e){
		e.preventDefault();
		if(NotAllowedNullVal($("#materialCode"), "Material Code", "#error_block"))
			if(NotAllowedNullVal($("#materialDescription"), "Material Description", "#error_block"))
				if(NotAllowedNullVal($("#uom"), "Unit of Measure", "#error_block"))
					if(NotAllowedNullVal($("#AvgUni"), "Average cons per day", "#error_block"))
					if(numberValidation($("#AvgUni").val(), "Average cons per day", "#error_block"))
						if(NotAllowedNullVal($("#LeaTim"), "Lead time in days", "#error_block"))
						if(numberValidation($("#LeaTim").val(), "Lead time in days", "#error_block"))
							if(NotAllowedNullVal($("#TraTim"), "Transaction time in days", "#error_block"))
							if(numberValidation($("#TraTim").val(), "Transaction time in days", "#error_block"))
								if(NotAllowedNullVal($("#moq"), "Supplier MOQ", "#error_block"))
								if(numberValidation($("#moq").val(), "Supplier MOQ", "#error_block"))
									if(NotAllowedNullVal($("#eoq"), "EOQ", "#error_block"))
									if(numberValidation($("#eoq").val(), "EOQ", "#error_block"))
										if(NotAllowedNullVal($("#safe"), "Saftey factor", "#error_block")){
					
						
						var add_form_data={
							"materialCode": $('#materialCode').val(),
							"keptInStock": $('#sto').val(),
							"readilyAvailable": $('#ava').val(),
							"averagePerDayUnits": $('#AvgUni').val(),
							"leadTime": $('#LeaTim').val(),
							"transTime": $('#TraTim').val(),
							"supplierMOQ": $('#moq').val(),
							"eoq": $('#eoq').val(),
							"safetyFactory": $('#safe').val(),
							"regularIntermediate": $('#ReIn').val(),
							"materialDescription": $('#materialDescription').val(),
							"unitId": $('#uom').val(),
							"ssNormUnits": $('#ssNormUnits').val(),
					        "fsDays" : $('#fsDays').val(),
					        "itemCategory": $('#category').val()
						}
							
						$.post({
							url: server_url + `materialInfoData/addMaterialInfoData`,
						 	contentType: "application/json",
						 	headers: authHeader,
							data : JSON.stringify(add_form_data),
							success : function(response) {
								console.log(response);
								if(response.status == "OK") {
									location.reload(true);
								}
							},
					        error: function (error) {
						 		console.log(error);
					    	if( error.responseJSON != undefined){
								errmssge=error.responseJSON.status;	
								console.log("Error responseJSON", error.responseJSON);
							}
							else{
					   	  		console.log("Error !!!");
					     	} 
						}
					});		
		}
	})
	
	
	
	
		
	
	               
	
	//DELETE MODAL
	$("#delMaterialbtn").click(function(){
        $("#delMaterial").modal('show');
    });
	//DELETE MODAL
	
})