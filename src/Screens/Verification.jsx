import { useNavigation } from '@react-navigation/native';
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const Verification = () => {
  const numDigits = 6;
  const [codes, setCodes] = useState(Array(numDigits).fill(''));
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [error, setError] =  useState("");
  const [isError, setIsError] = useState(false);
  const inputsRef = useRef([]);
  const navigation = useNavigation() 

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (text, idx) => {
   if(isError){
      setIsError(false);
      setError("");
    }
    const newCodes = [...codes];
    newCodes[idx] = text;
    setCodes(newCodes);

    // Agar digit enter kiya to agle box par jao
    if (text && idx < numDigits - 1) {
      inputsRef.current[idx + 1].focus();
    }
  };

  const handleKeyPress = (e, idx) => {
    if (e.nativeEvent.key === 'Backspace' && codes[idx] === '' && idx > 0) {
      inputsRef.current[idx - 1].focus();
    }
  };

 const handleNext = () => {
  const filledCount = codes.filter(code => code !== '').length;

  if (filledCount === 0) {
    setIsError(true);
    setError("Code is required.Check your email or text message to find the code");
  } 
  else if (filledCount < numDigits) {
    setIsError(true);
    setError("Code is too short. Check that you entered it correctly and try again");
  } 
  else {
    setIsError(false);
    setError("");

    navigation.navigate("RegisterPassword");
  }
};

  return (
    <View style={styles.container}>
      <View style={styles.mainContainer}>   
         <View>
           <TouchableOpacity onPress={() => navigation.goBack()}>
           <Svg xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 640 640">
           <Path d="M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z" fill={'white'}/></Svg>
           </TouchableOpacity>
            </View>
        <View style={styles.headerArea}>
          <Text style={styles.verfHeading}>Enter confirmation code</Text>
          <Text style={styles.verfTitle}>
           To confirm your account, enter 6-digit code that was we sent via WhatsApp to +923077023422
          </Text>
        </View>

        {/* OTP Inputs */}
        <View style={styles.boxContainer}>
          {codes.map((digit, idx) => (
            <View key={idx}
           style={[
                styles.inputBox,
                focusedIndex === idx && { borderColor: 'white', borderWidth: 1 }
              ]}>
            <TextInput
                ref={el => inputsRef.current[idx] = el}
                keyboardType="numeric"
                maxLength={1}
                value={digit}
                onChangeText={text => handleChange(text, idx)}
                onKeyPress={e => handleKeyPress(e, idx)}
                onFocus={() => setFocusedIndex(idx)}
                onBlur={() => setFocusedIndex(null)}
                selectionColor="#e4c6c600"
                style={[styles.inputText, { color: '#fff' }]} 
              />
            </View>
          ))}
        </View>

        <View>
             {error !== "" && (
                <Text style={{ color: '#F08080', marginTop: 10, fontSize: 13, marginLeft : 2, marginBottom :3, marginEnd :6  }}>
                  {error}
                </Text>
              )}
          </View>
         
          <View>
               <TouchableOpacity onPress={handleNext}>
           <View style={styles.otpBtn} >
            <Text style={styles.loginText}>Next
            </Text>
          </View>
             </TouchableOpacity>
            
          <TouchableOpacity>
         <View style={styles.resendBtn}>
               <Text style={styles.btnText}>
                 I didn't recieve the code 
               </Text>
             </View>
             </TouchableOpacity>
          </View>

      </View>
    </View>
  );
};

export default Verification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
        backgroundColor : '#111e22',
  },

  mainContainer: {
    marginTop: 46,
    marginHorizontal: 25,
  },
  headerArea: {
    marginTop : 18,
    marginBottom: 30,
  },
 verfHeading: {
    fontWeight: '700',
    color: '#dcdcdc',
    fontSize: 24,
  },
  verfTitle: {
    color: '#dcdcdc',
    fontSize: 15,
    marginTop: 8,
  },
  boxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Boxes ke darmiyan barabar gap
    width: '100%',
    marginBottom : 8

  },
  inputBox: {
    width: 48,
    height: 60,
    borderWidth: 1,
    borderColor : '#45595ff1',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    width: '100%',
  },
  
  loginText : {
  textAlign : 'center',
  fontSize  : 16,
  color : 'white'
  },

  
  otpBtn :{
    backgroundColor : '#0960cb',
    borderRadius : 25,
    height : 43,
    marginVertical : 15,
    alignItems : 'center',
    justifyContent : 'center'

  },

   resendBtn : {
    borderWidth : 1 ,
    borderColor : '#45595ff1',
    borderRadius : 20 , 
    height : 45,
    justifyContent : 'center',
   alignItems : 'center',
  },
  btnText : {
   color :'#e0e2e4',
   fontSize : 16,
   textAlign : 'center'
  },

});