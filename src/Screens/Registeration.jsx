

import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { View , Text,TextInput, StyleSheet, Image, Touchable, TouchableOpacity } from 'react-native'
import Svg, { Path  } from 'react-native-svg';


const Registeration = () => {
  const [active , setActive] = useState("");
  const [isNumberMode , setIsNumberMode] = useState(true);
  const [inputValue , setInputValue] = useState("");
  const [number , setNumber] = useState("");
  const [email ,  setEmail] = useState("");
  const [error, setError] =  useState("");

   const navigation = useNavigation();
  
    const handleRegister = () =>{
      const emailRjex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[0-9]{10,12}$/;
      const currentInput = isNumberMode ? number.trim() : email.trim().toLowerCase();
      if(currentInput === ""){
        setError(isNumberMode ? "Mobile number is required" : "Email address required");
        return
      }
    
      if(isNumberMode){
        if(!phoneRegex.test(number)){
        setError("Look like your mobile number may be inccorect.Try entering your full number");
        return;
        }
      }else{
        if(!emailRjex.test(email)){
          setError("Enter a correct email address, such as name@example.com");
          return
        }
      }

      setError("");
      console.log("resgister successfully");
      navigation.navigate("Verification");
    };

const toggleMode = () => {
    setIsNumberMode(!isNumberMode);
    setInputValue("");
    setActive("");
    setError("");
    setNumber("");
    setEmail("");
}
  

  return (
 <View style={styles.pageBg}>
   <View style={styles.pagePadding}>
    <View>
   <TouchableOpacity onPress={() => navigation.goBack()}>
   <Svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 640 640">
   <Path d="M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z" fill={'white'}/></Svg>
   </TouchableOpacity>
    </View>
    <View style={styles.infoArea}>
    <Text style={styles.infoHeading}>
        {isNumberMode ? "What's your mobile number?" : "What's your email address?"}
    </Text>
       <Text style={styles.infoTitle}>
                {isNumberMode ? 
                " Enter the mobile number on which you can connected.No one will see this on your profile." 
                 :"Enter the email address on which you can connected.No one will see this on your profile."}

    </Text>
    </View>
         
<View style={[
    styles.inputBox, 
    { borderColor: active === 'mainInput' ? '#bbd1d8f1' : '#45595ff1' } ,
    error !== "" && { borderColor: '#F08080'} 

]}>
       <Text
     pointerEvents="none"
         style={[
      styles.label , 
      (active === 'mainInput' ||  (isNumberMode ? number : email) !== "") ? styles.labelMove : styles.labelInitial,
       error !== "" && { color: '#F08080'} 

    ]}>{isNumberMode ? "Mobile Number" :  "Email address"}</Text>
    <TextInput
     key={isNumberMode ? "mobile-input" : "email-input"} 
    onFocus={() => {setActive("mainInput"), setError("")}}
    onBlur={() => setActive("")}
    onChangeText={(val) => {isNumberMode ? setNumber(val) : setEmail(val);setError("")}}
   selectionColor="#ffffff"
    keyboardType={isNumberMode ?  "phone-pad" : "email-address" }
    value={isNumberMode ? number: email}
    style={{ flex: 1,
    color: 'white',
    paddingTop : 25,
    paddingHorizontal: 15,
    height : 60,
    zIndex: 10
  }} />

    <View style={{marginEnd : 4}}>
   {(isNumberMode ? number : email ) !== "" &&(
    error !== "" ?(
    <Svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={22} height={22}>
  <Path 
    d="M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM320 384C302.3 384 288 398.3 288 416C288 433.7 302.3 448 320 448C337.7 448 352 433.7 352 416C352 398.3 337.7 384 320 384zM320 192C301.8 192 287.3 207.5 288.6 225.7L296 329.7C296.9 342.3 307.4 352 319.9 352C332.5 352 342.9 342.3 343.8 329.7L351.2 225.7C352.5 207.5 338.1 192 319.8 192z" 
    fill="none" 
    stroke="#F08080" 
    strokeWidth="40"
  />
</Svg> ) :

  (<TouchableOpacity onPress={() => {
    if(isNumberMode){
      setNumber("");
    }else{
      setEmail("");
    }setError("");
  }}>
    <Svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"
  width={24} height={24}><Path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" fill={'#a9b6baf1'}/></Svg>
   </TouchableOpacity>)
  )}
</View>

  

 </View> 
  <View>
     {error !== "" && (
        <Text style={{ color: '#F08080', marginTop: 10, fontSize: 13, marginLeft : 2, marginBottom :3, marginEnd :6  }}>
          {error}
        </Text>
      )}
  </View>
 
 
 <View style={styles.bottomText}>
  {isNumberMode && (
    
    <Text style={[isNumberMode ? { color : '#a6b4b8f1', marginTop : 18, marginBottom : 5} :{ marginTop : -13}]}>
    You may receive WhatsApp and SMS notifications from us.{" "}
    <Text 
        style={{ color: '#05a6fd', fontWeight: '500' }}>
        Learn more
      </Text>
    </Text>
  )}
  
 </View>
    <TouchableOpacity onPress={handleRegister}>
  <View style={styles.loginBtn} >
   <Text style={styles.loginText}>Next
   </Text>
 </View>
    </TouchableOpacity>
   
 <TouchableOpacity onPress={toggleMode}>
<View style={styles.switchBtn}>
      <Text style={styles.BtnText}>
        {isNumberMode ? 'Sign up with email address' : 'Sign up with mobile Number'}
      </Text>
    </View>
    </TouchableOpacity>
  </View> 
 <View style={styles.bottomArea}>
     <View style={styles.metaSpace}> 
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.bottomText}>i already have an account</Text>
        </TouchableOpacity>
       </View>

  </View>

 </View>
  )
}

export default Registeration 

const styles = StyleSheet.create({
 
    pageBg :{
        flex : 1,
        backgroundColor : '#111e22',

    },

    pagePadding :{
     marginHorizontal : 15,
     marginTop : 45
    },

    infoArea : {
     marginBottom : 8,
     marginTop : 22
    },
  infoHeading : {
   fontWeight : 500,
   fontSize : 22,
   color : '#e5e4e4',
   letterSpacing :2
  },

  infoTitle : {
   fontSize : 16,
   color : '#e5e4e4',
   marginTop : 10
  
  },
     inputBox: {
    flexDirection: 'row',
    width: '100%',
    height: 58,
    marginTop: 15,
    borderRadius : 17,
    padding: 4,
    backgroundColor: "transperent",
    borderColor : '#45595ff1',
    borderWidth : 1,
    position: 'relative', 
    alignItems : 'center'

  },
  bottomTitle : {
   color : '#a6b4b8f1',
   marginTop : 18
  } , 

  loginText : {
  textAlign : 'center',
  fontSize  : 16,
  color : 'white'
  },

  
  loginBtn :{
    backgroundColor : '#0960cb',
    borderRadius : 25,
    height : 43,
    marginVertical : 15,
    alignItems : 'center',
    justifyContent : 'center'

  },

  bottomArea : {
   position : 'absolute',
   bottom :85,
   right : 0,
   left : 0
  },

    bottomText: {
    color : '#239cff',
    fontSize : 16,
    alignItems : 'center',
    textAlign : 'center'
  },

  switchBtn : {
    borderWidth : 1 ,
    borderColor : '#45595ff1',
    borderRadius : 20 , 
    height : 45,
    justifyContent : 'center',
   alignItems : 'center',
  },
  BtnText : {
   color :'#e0e2e4',
   fontSize : 16,
   textAlign : 'center'
  },


  label : {
    marginStart : 15,
    color : '#9fb1bff1',
    position : 'absolute'
  },
  labelInitial: {
    top : 18,
  },

  labelMove : {
    top: 8,  
          
  }

})
