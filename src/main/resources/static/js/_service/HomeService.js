//**********Offer Carousel*************//
  function getUploadOfferData(){

    	
      	$.ajax({
      			
      		     type: 'GET', 
                   url : server_url+'utility/getUploadOfferData',	     
                   enctype: 'multipart/form-data',
                   processData: false,
                   contentType: false,

                   data : null,
          
                   success : function(response) {

      	           console.log(response)
      	 	        	
      	            if(response.respCode == 1){  		            
      	            	getCarouselOffer(response.respData); 		            		             	       
      	            }else{
      		            errorBlock("#error_block",response.respData)
                      }
                   },
                   error: function (error) {
      	                console.log(error)
                          if( error.responseJSON != undefined){
       	                   errorBlock("#error_block",error.responseJSON.respData);
                          }else{
       	                   errorBlock("#error_block","Server Error! Please contact administrator");
                          }         
                          // $('.spinner-border').hide()
                   }
          })
      }
  
  function showOfferDetailModal(offerimagefullpath,validdatefrom,validdateto,campaigncode,twentyRate,fourtyRate,fourtyHcRate){

      $("#modalImgId").attr("src",offerimagefullpath); 	

      $("#modalOfValidDateFromId").text(validdatefrom);
      $("#modalOfValidDateToId").text(validdateto);
      $("#campaigncode").text(campaigncode);

  	$("#modalOfTwentyRate").text(twentyRate);
  	$("#modalOfFourtyRate").text(fourtyRate);
  	$("#modalOfFourtyHcRate").text(fourtyHcRate);
  	
  	$('#viewMoreModal').modal('show');
   }
  
  function getCarouselOffer(data){

	     var elementLi = '';
	     var carDiv  = '';
		 
	     for(var i=0 ; i < data.length  ; i++){

	       var offerimagefullpath = data[i].offerimagefullpath;
	       var validdateto = data[i].validdateto;
	       var validdatefrom = data[i].validdatefrom;
	       var offername = data[i].offername;
	       var campaigncode = data[i].campaigncode;

	       var twentyRate = data[i].twentyftrate;
	       var fourtyRate = data[i].fourtyftrate;
	       var fourtyHcRate = data[i].fourtyfthcrate;
	       
		   var className = '';

		   if(i == 0 ){
		       className = "active";
		   }else{
		       className = "";
		   }
		     elementLi = elementLi + '<li data-target="#myCarousel" data-slide-to="'+i+'" class="'+className+'"></li>';
		     
          carDiv = carDiv + '<div class="carousel-item '+className+'">'+
                            '<img class="place_img" src="'+offerimagefullpath+'" alt="Los Angeles" width="100%" height="auto">'+
                            '<h3 class="place_hd">'+offername+'</h3>'+
	                           '<p class="place_line">Valid till '+validdateto+'</p>'+
	                           '<p class="place_line"> <a href="#" onclick="showOfferDetailModal(\''+offerimagefullpath+'\',\''+validdatefrom+'\',\''+validdateto+'\',\''+campaigncode+'\',\''+twentyRate+'\',\''+fourtyRate+'\',\''+fourtyHcRate+'\');">....more</a></p>'+
                           '</div>';
		 }
	     
 	     //<a  data-target="#viewMoreModal" data-toggle="modal"  href="#viewMoreModal">....more</a>
		 $("#offerCarouselId").append(elementLi);
		 $("#offerCarouselInnerId").append(carDiv);
		 
}
  
  
  
//**********end of offer carousel**********//

//**********Suggetion list show in origin input text******************//
function getSuggetionOriginList(originInput){
		
		 var originList=[]; 
		 
		 $.ajax({
			   type: 'GET',  		     	
			   contentType: "application/json",
			   url : server_url+'utility/getAllOrigin?origin='+originInput,
			   headers: authHeader,
			   data: null
			})
			.done(function(response) {
				try{
									
                   if( response != null){
                	  
                       for(var key in response.respData)
                       { 
                    	   var locationCode = response.respData[key].locationcode;
                    	   var locationName = response.respData[key].locationname;
                    	   var locationNameCode = locationName+" ("+locationCode+")";
                           originList.push(locationNameCode);
                       }
                   }
					
				}catch(err){				
					console.log("No Data Found");					
				}
			})
			.fail(function(err) {			
				    console.log("Failed");				   
		    });

		    return originList;
	}

//**********Suggetion list show in destination input text******************//
	function getSuggetionDestinationList(destinationInput){
		
		 var destinationList=[]; 
		 
		$.ajax({
			
			   type: 'GET',  		     	
			   contentType: "application/json",
			   url : server_url+'utility/getAllDestination?destination='+destinationInput,
			   headers: authHeader,
			   data: null
			})
			.done(function(response) {
				try{
					
					if( response != null){
	                	  
	                       for(var key in response.respData)
	                       { 	                           
	                    	   var locationCode = response.respData[key].locationcode;
	                    	   var locationName = response.respData[key].locationname;
	                    	   var locationNameCode = locationName+" ("+locationCode+")";
	                    	   destinationList.push(locationNameCode);	                    	   
	                       }
	                 }
					 
				}catch(err){				
					console.log("No Data Found");
				}
			})
			.fail(function(err) {			
				    console.log("Failed");
		    });

	    return destinationList;
	}	

	
	
function getAllPackageUnits(){
		 
			$.ajax({
				
				   type: 'GET',  		     	
				   contentType: "application/json",
				   url : server_url+'utility/packageUnits',
				   data: null
				})
				.done(function(response) {
					try{
						
						var ddl = document.getElementById("packUnitDropdownId");
		                var option = document.createElement("OPTION");
		                
						if(response != null && response.respData.length !=0){
					        $('#packUnitDropdownId').empty();	             
		                   /* option.innerHTML = 'Choose Unit';
						    option.value = '0';
						    ddl.options.add(option);*/	
												
							for( i=0 ; i< response.respData.length ; i++){
										  
							       var option = document.createElement("OPTION");
							       option.innerHTML = response.respData[i].units;
							       option.value = response.respData[i].id;
							       ddl.options.add(option);			
							} 
												  		   
						}else{
							$('#packUnitDropdownId').empty();
							option.innerHTML = 'No Package Units available';
						    option.value = '0';
						    ddl.options.add(option);
						}
						 
					}catch(err){				
						console.log(response.respData);
					}
				})
				.fail(function(err) {			
					    console.log("Failed");
			    });
	}
	
	
//*******Start Home page Recent Search functionality*******//
	
	function showRecentSearchData(){

		$.ajax({
			   type: 'GET',  		     	
			   contentType: "application/json",
			   url : server_url+'utility/recentSearch',
			   data: null
			})
			.done(function(response) {
				try{
									
                if( response != null){
             	  
                   showRecentSearchDataOnDiv(response.respData);
                }
					
				}catch(err){				
					console.log("No Data Found");		
					$("#recentSearchAppId" ).append( '<span>No Data Found</span>' );
				}
			})
			.fail(function(err) {			
				$("#recentSearchAppId" ).append( '<span>No Data Found</span>' );
				    console.log("Failed");				   
		    });
		

	}

	var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
		 "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	 
	function dateFormat(d){
		  var t = new Date(d);
		//  return t.getDate()+'-'+monthNames[t.getMonth()]+'-'+t.getFullYear();
		  return monthNames[t.getMonth()]+' '+t.getDate();
	}
	
   function showRecentSearchDataOnDiv(data){

   	var recentSearch = '';
   	for (var i=0; i <data.length ;i++){

   		var className = 'recent_links recent_hidden_link';
   		if(i == 0){
   			className = 'recent_links';
       	}
       	var searchDate = data[i].searchdate;
       	var origin = data[i].origincode;
       	var destination = data[i].destinationcode;
       	      	
		    var shortMonthDateName = dateFormat(searchDate);
       	var appendVar = '<a href="#" class="'+className+'" onclick="setRecentSearchDataOnSearchField('+data[i].id+')">'+origin+'<span class="black_txt">to</span> '+destination+' <span class="recent_date">- ('+shortMonthDateName+')</span></a>';
   		recentSearch = recentSearch + appendVar;
       }
   	$("#recentSearchAppId" ).append( recentSearch );
       
   }
   
 //*******End Home page Recent Search functionality*******//
   
 //*******Start Cargo Ready Date in dd-Month-yyyy***************//
   function cargoReadyDateFormat(d){
	   
	   var dateMomentObject = moment(d, "DD-MM-YYYY"); // 1st argument - string, 2nd argument - format
	   var t = dateMomentObject.toDate(); // convert moment.js object to Date object
	  // var t = new Date(d);
	   return t.getDate()+'-'+monthNames[t.getMonth()]+'-'+t.getFullYear();
		
   }
 //*******End Cargo Ready Date in dd-Month-yyyy***************//  
   
 //*********Start Recent Search data show in form**************//
   function setRecentSearchDataOnSearchField(id){
       
       $.ajax({
			   type: 'GET',  		     	
			   contentType: "application/json",
			   url : server_url+'utility/recentSearchById?id='+id,
			   data: null
			})
			.done(function(response) {
				try{
									
                if( response != null){

                	var origin = response.respData.origin;
                	var originCode = response.respData.origincode;
                	
                	var destination = response.respData.destination;
                	var destinationCode = response.respData.destinationcode;
                	
             	   $("#originInputId").val(origin+" ("+originCode+")");
             	   $("#destinationInputId").val(destination+" ("+destinationCode+")");

             	   if(response.respData.cargocategory == "GEN"){
	  					$("#genRadiobtnId").prop("checked", true);
		  		   }else if(response.respData.cargocategory == "GAZ"){
		  				$("#hazRadioBtnId").prop("checked", true);
				   }else if(response.respData.cargocategory == "REEFER"){
				  		$("#reeferRadioBtnId").prop("checked", true);
				   }

             	   var cargoReadyDate = response.respData.cargoreadydate;
             	   var cargoNewDateFormat = cargoReadyDate;
             	   $("#cargoReadyDateId").val(cargoNewDateFormat); 
             	   if(response.respData.shipmenttype == "fcl"){
		  				
	  					$("#shipTypeFclId").prop("checked", true);
	  					$("#lclData").hide();
	  			        $("#fclData").show();
	  			         					 					
			  		}
	  				$("#twentyFtCountInId").val(response.respData.twentyftcount);  							  				
	  				$("#fourtyFtCountInId").val(response.respData.fourtyftcount);		  								  				
	  				$("#fourtyFtHcCountInId").val(response.respData.fourtyfthccount);	  							  				
	  				$("#fourtyFiveFtCountInId").val(response.respData.fourtyfiveftcount);
	  			
	  				
                }
					
				}catch(err){				
					console.log("No Data Found");					
				}
			})
			.fail(function(err) {			
				    console.log("Failed");				   
		    });
   }
   //********* End Recent Search data show in form**************//