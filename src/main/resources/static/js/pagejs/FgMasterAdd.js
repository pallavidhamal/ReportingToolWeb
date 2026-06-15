var optionsData = "";

$(document).ready(function () {

		getRmList();
});
		
$(document).on("click", "#addfinishedGoodSubmit", function (e) {				
		
e.preventDefault();
if(NotAllowedNullVal($("#addName"), "Finished Good Name", "#error_block"))
  if(NotAllowedNullVal($("#addPrice"), "Price", "#error_block"))
//	if (ValidateRm())
		// if(ValidateRMRow())
		if (ValidateNotNull(".quanty", "Quantity"))
	//if(NotAllowedNullVal($('#addRemark'),"Remark","#error_block"))
	 {
					
		var myarray=[];
		var i =  0 ;
		
		var seen = new Set();
		var duplicateFound = true;
		
		$("#fgRmBody").find('tr').each(function (){
		
		
		console.log("fgRmBody Q value ",$("#fgRmBody").find('tr').eq(i).find('td').eq(1).find("input").val());
		
		var key = $("#fgRmBody").find('tr').eq(i).find('td').eq(0).find("select").val();
		
		if(SelectBoxNotAllowedNullVal($("#fgRmBody").find('tr').eq(i).find('td').eq(0).find("select"),"Raw Material","#error_block"))
		if(NotAllowedZeroVal($("#fgRmBody").find('tr').eq(i).find('td').eq(1).find("input"),"Raw Material Quantity","#error_block")){
		 if (seen.has(key)) {
			
			console.log("dupp found "+key);
			
			//$(setupErrDiv).append("Duplicate row found");
			errorBlock("#error_block", " Duplicate row for RM found ")
			
		    duplicateFound = false;
		    return false; // break out of loop
		  	} else {
		    
		    seen.add(key);
		
			var lineData  = {
				// stationid 			 : stationidId,
				 rawmaterialid		 : $("#fgRmBody").find('tr').eq(i).find('td').eq(0).find("select").val(),
				 quantity			 : $("#fgRmBody").find('tr').eq(i).find('td').eq(1).find("input").val(),
			};
			 	  i++;
			 myarray.push(lineData);

			}			
		  }else{
			duplicateFound = false;
		  }
			 console.log("====myarray======",myarray);
		});
		
		if(duplicateFound){
		 
       	  console.log("I am at add form data")
	      var add_form_data={
			
		        "name": $('#addName').val(),
		        "price": $('#addPrice').val(),
		        "remark": $('#addRemark').val(),
				"finishedGoodRmIncomingDto" : myarray
	       }
            console.log(add_form_data);
               
           $.post({
               url: server_url + `finishedGood/add`,
               contentType: "application/json",
               headers: authHeader,
               data : JSON.stringify(add_form_data),
               success : function(response) {
                   console.log("i am in success");
                   
                   if(response.status == "OK") {
					 ajaxsuccessmsg('Form Submitted successfully !');
					 setTimeout(function(){ window.location.href =contextPath+ `fgMaster`;}, 1000);
					 
                   }
               },
               error: function (error) {
				console.log(error);
				ajaxerrormsg(error);
           }
       });	
       }	
   }
})
       
       
	   
   var counter = 2;
   	
   	$(document).on("click", "#addMore", function(e){

            event.preventDefault();

            var newRow = $("<tr>");
            var cols = "";

            // Table columns
          /*  cols += '<th scrope="row">' + counter + "</th>";*/
            cols +=
              `<td><select name="titles" id="selRawMaterial${counter}" class="form-input demo selRawMaterial form-control "  style="width: 100%">
                <option value="">Select Raw Material</option>` +
              optionsData +
              `</select></td>`;
            cols += `<td><input class="qty form-control nuz rounded-0 integer quanty" type="text"  id="qty" ></td>`;
            cols += '<td><a href="#" class="deletBtn deleteBtn1" id="deleteRow"><img  src="/images/delete.png"  ></a></td>';

            // Insert the columns inside a row
            newRow.append(cols);

            // Insert the row inside a table
            $("#fgRmBody").append(newRow);

           	 $('#productCategory'+counter).select2();
      		  $('#product'+counter).select2();  

            // Increase counter after each row insertion
            counter++;
            // Remove row when delete btn is clicked
            $("table").on("click", "#deleteRow", function (event) {
              $(this).closest("tr").remove();
              counter -= 1;
            });
          });	   
          
   function getRmList(){
   		
   	$.ajax({
   	    type: 'GET',
   	    url: server_url + "rawMaterial/get",
   	    enctype: 'application/json',
   	    headers: authHeader,
   	    processData: false,
   	    contentType: false,
   	    data: null,
   	    success: function (response) {
   	
   			console.log("==========response=====",response)
   			
   					$(".selRawMaterial").empty();			
   					$(".selRawMaterial").append('<option value=' + 0+ '>  - Select Raw Material - </option>');
					
				//	optionsData =  '<option value=' + 0+ '>  - Select Raw Material - </option>';
   									
   					$.each(response.payload, function( index, value ){
   									
   					$(".selRawMaterial").append('<option value="'+ value.id + '">'+ value.name+' </option>');
   					
					optionsData =    optionsData + '<option value="'+ value.id + '">'+ value.name+' </option>';
					
   				    });
   				
   			},
   			error: function (error) {
   	             ajaxerrormsg(error);
   	        },	
   		});
   	
   } 
	   

   function ValidateRm()
   {
   		$(".selRawMaterial").each(function() {
   			
 			if(SelectBoxNotAllowedNullVal($(this),"Raw Material","#error_block"))	
   		     {
   				
   		    	flag=true; 
   		    	console.log("iff-----");
   		     }
   			 else
   			 {
   				 flag=false;
   				 return flag;
   				 console.log("else-----");
   			 }
   		 });
   		return flag;
   }	
   
   function ValidateRMRow()
	{
		//$(setupErrDiv).empty();
		var seen = new Set();
		var duplicateFound = true;
		 
		$('#purchaseProducts tr').each(function () {
		
		  var it = $(this).find('td:eq(0) select').val();
		//  var sett = $(this).find('td:eq(1) select').val();
		  
		//  var key = st + '-' + sht+ '-' +it+ '-' +sett;
		
		var key = it;

		  if (seen.has(key)) {
			
			console.log("dupp found "+key);
			
			//$(setupErrDiv).append("Duplicate row found");
			errorBlock("#error_block", " Duplicate row for RM found 111")
			
		    duplicateFound = false;
		    return false; // break out of loop
		  } else {
		    seen.add(key);
		  }
		});
		
		return duplicateFound;
		
	}
   	   
	 