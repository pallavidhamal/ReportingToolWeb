$(document).ready(function () {
	$('.loaderwrap').hide(); $('.spinner').hide();
	
	// getting value from url
	function GetURLParameter(sParam){
	    var sPageURL = window.location.search.substring(1);
	    var sURLVariables = sPageURL.split('&');
	    for (var i = 0; i < sURLVariables.length; i++)
	    {
	        var sParameterName = sURLVariables[i].split('=');
	        if (sParameterName[0] == sParam)
	        {
	            return decodeURIComponent(sParameterName[1]);
	        }
	    }
	}
	var mat_id = GetURLParameter('matCode');
	
	var detail_form_data ={
			"materialCode": mat_id
	}
	
	 $.ajax({
		    type: 'GET',
		    url: server_url + `materialInfoData/getMaterialInfoByMaterialCode/${mat_id}`,
		    enctype: 'multipart/form-data',
		    headers: authHeader,
		    processData: false,
		    contentType: false,
		    data: null,
		    success: function (response) {
		      $('#materialCode').text(response.payload.materialCode);
		      $('#materialDescription').text(response.payload.materialDescription);
		      $('#regularIntermediate').text(response.payload.regularIntermediate);
		      $('#unitOfMeasurementValue').text(response.payload.unitOfMeasurementValue);
		      $('#keptInStock').text(response.payload.keptInStock);
		      $('#readilyAvailable').text(response.payload.readilyAvailable);
		      $('#averagePerDayUnits').text(response.payload.averagePerDayUnits);
		      $('#leadTime').text(response.payload.leadTime);
		      $('#transTime').text(response.payload.transTime);
		      $('#supplierMOQ').text(response.payload.supplierMOQ);
		      $('#eoq').text(response.payload.eoq);
		      $('#safetyFactory').text(response.payload.safetyFactory);
		    },
		    error: function (error) {
		      console.log(error)
		    }
		  })
	
			
	$.post({
			url: server_url + "report/getMaterialdetailsByMaterialCode",
		 	contentType: "application/json",
		 	headers: authHeader,
			data : JSON.stringify(detail_form_data),
			success : function(response) {
				console.log("res", response);
				displayChartByQuantity(response, 'quantity');
				$('#quantityValueSubmit').on('click', function(e) {
					displayChartByQuantity(response, $('#quantityValue').val())
				})
				function displayChartByQuantity(resData, resVal){
					console.log("resval =", resVal);
					// Themes begin
				    am4core.useTheme(am4themes_animated);
				    // Themes end

				    // Create chart instance
				    var chart = am4core.create("chartdiv", am4charts.XYChart);
				    chart.data = resData.payload;

				    // Create axes
				    var categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
				    categoryAxis.dataFields.category = "report_date";
				    categoryAxis.renderer.grid.template.location = 0;
				    categoryAxis.renderer.minGridDistance = 30;

//				    categoryAxis.renderer.labels.template.adapter.add("dy", function(dy, target) {
//				      if (target.dataItem && target.dataItem.index & 2 == 2) {
//				        return dy + 25;
//				      }
//				      return dy;
//				    });

				    var valueAxis = chart.yAxes.push(new am4charts.ValueAxis());

				    // Create series
				    var series = chart.series.push(new am4charts.ColumnSeries());
				    if(resVal === 'quantity'){
				    	series.dataFields.valueY = "cur_inv_units";
				    }else{
				    	series.dataFields.valueY = "cur_inv_lacs";
				    }
				    
				    series.dataFields.categoryX = "report_date";
				    if(resVal === 'quantity'){
				    	series.name = "cur_inv_units";
				    }else{
				    	series.name = "cur_inv_lacs";
				    }
				    
				    series.columns.template.tooltipText = "{categoryX}: [bold]{valueY}[/]";
				    series.columns.template.fillOpacity = 1;

				    var columnTemplate = series.columns.template;
				    columnTemplate.strokeWidth = 1;
				    columnTemplate.strokeOpacity = 1;

				    series.columns.template.adapter.add("fill", function(fill, target) {
				                 return am4core.color("#000000"); // bar color
				            });
				    chart.scrollbarX = new am4core.Scrollbar();
				    
				    categoryAxis.renderer.labels.template.rotation = 90;
				    categoryAxis.renderer.labels.template.horizontalCenter = "middle";
				}
			},
	        error: function (error) {
		 		console.log(error)
		 		console.log(error.responseJSON) 
		}
	});
	

	
	//GetURLParameter();
})