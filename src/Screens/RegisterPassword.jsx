

import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { View , Text,TextInput, StyleSheet, Image, Touchable, TouchableOpacity } from 'react-native'
import Svg, { Path  } from 'react-native-svg';


const Registeration = () => {
  const [active , setActive] = useState("");
  const [password , setPass] = useState("");
 const [error, setError] =  useState("");
 const [isPasswordVisible, setIsPasswordVisible] = useState(false);
const [isChecked, setIsChecked] = useState(false);  

   const navigation = useNavigation();
  
    const handleRegister = () =>{
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
      
    if(password === ""){
      setError("Password cannot be empty.")
    }else if(!passwordRegex.test(password)){
      setError("Password must be 8+ characters with at least one uppercase letter and one number") 
    }else{
  
      setError("");
      navigation.navigate("mainTab");
    }
    };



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
   Create password
    </Text>
       <Text style={styles.infoTitle}>
             create a password with at lest six  letter or number.it should be something that others can't guess.
    </Text>
    </View>

<View style={[
    styles.inputBox, 
    { borderColor: active === 'mainInput' ? '#bbd1d8f1' : '#45595ff1'},
    error !== "" && { borderColor: '#F08080'} 
]}>
    <Text 
        pointerEvents="none" 
        style={[
            styles.label, 
            (active === 'mainInput' || password !== "") ? styles.labelMove : styles.labelInitial,
            error !== "" && { color: '#F08080'} 
        ]}>
        Password
    </Text>
    
    <TextInput
        onFocus={() => {setActive("mainInput"), setError("")}}
        onBlur={() => setActive("")}
        onChangeText={(val) => {setPass(val), setError("")}}
        value={password}
        secureTextEntry={!isPasswordVisible} // <--- Hidden by default
        style={{ 
            flex: 1,
            color: 'white',
            paddingTop: 20, 
            paddingHorizontal: 15,
            height: 60,
        }} 
    />

    <View style={{ justifyContent: 'center', paddingRight: 10 }}>
        {error !== "" ? (
            <Svg viewBox="0 0 512 512" width={20} height={20}>
                <Path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24V264c0 13.3-10.7 24-24 24s-24-10.7-24-24V152c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" fill="#F08080" />
            </Svg>
        ) : (
            password !== "" && (
                <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                    <Svg viewBox="0 0 576 512" width={22} height={22}>
                        <Path 
                  fill={isPasswordVisible ?  "#05a6fd" : "#a9b6baf1"}
                            d="M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64a64 64 0 1 0 0 128 64 64 0 1 0 0-128z"
                        />
                    </Svg>
                </TouchableOpacity>
            )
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
 
 
<View style={styles.rememberContainer}>
  <TouchableOpacity 
    activeOpacity={0.8}
    onPress={() => setIsChecked(!isChecked)} 
    style={styles.checkboxWrapper}
  >
    <View style={[
      styles.checkboxBase, 
      isChecked ? styles.checkboxChecked : styles.checkboxUnchecked
    ]}>
      {isChecked && (
        <Svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <Path 
            d="M20 6L9 17L4 12" 
            stroke="black" 
            strokeWidth="4" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </Svg>
      )}
    </View>
     </TouchableOpacity>
    <View>
      <Text style={styles.bottomTitle}>
      Remember login info. <Text style={{color : '#05a6fd'}}>Learn more</Text>
    </Text>
    </View>
 
</View>





    <TouchableOpacity onPress={handleRegister}>
  <View style={styles.signUpBtn} >
   <Text style={styles.btnText}>Next
   </Text>
 </View>
    </TouchableOpacity>

  </View> 
 <View style={styles.bottomArea}>
     <View style={styles.haveAccount}> 
        <TouchableOpacity onPress={handleRegister}>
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

  },

 rememberContainer : {
  flexDirection : 'row',
  alignItems : 'center',
},

  checkboxBase: {
    width: 18, 
    height: 18,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,

  },
  checkboxUnchecked: {
    borderWidth: 1.5,
    borderColor: '#45595f',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: '#05a6fd',
    borderWidth: 0,
  },

  bottomTitle : {
   color : '#f7f7f7f1',
   marginTop : 18,
   textAlign : 'left',
   fontWeight : 'bold',
   marginBottom : 10
  } , 

btnText : {
  textAlign : 'center',
  fontSize  : 16,
  color : 'white'
  },

  
  signUpBtn :{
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

  createBtn : {
    borderWidth : 1 ,
    borderColor : '#45595ff1',
    borderRadius : 20 , 
    height : 45,
    justifyContent : 'center',
   alignItems : 'center',
  },
  createText : {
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
