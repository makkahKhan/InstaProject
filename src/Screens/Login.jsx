

import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react'
import { View, Text, TextInput, StyleSheet, Image, Touchable, TouchableOpacity, Alert } from 'react-native'
import Svg, { Path } from 'react-native-svg';


const Login = () => {
  const [active, setActive] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const navigation = useNavigation();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  const handleRegister = () => {
    if (email.trim() === "" && password.trim() === "") {
      Alert.alert(
        "Login Error",
        "Please enter your credentials to login. If you don't have an account, you can create one.",
        [
          {
            text: 'Create New Account',
            onPress: () => navigation.navigate("Registeration"),
            style: 'destructive'
          },
          {
            text: 'OK',
            style: 'default',
          }
        ],
        { cancelable: true }
      ); return;
    } else if (email.trim() === "") {
      Alert.alert(
        "",
        "Please enter your email, number or userName to login",
        [
          {
            text: 'Create New Account',
            onPress: () => navigation.navigate("Registeration"),
            style: 'destructive'

          },
          {
            text: 'OK',
            style: 'default',
          }
        ],
        { cancelable: true }
      );
    } else if (password.trim() === "") {
      Alert.alert(
        "Password Error",
        "Please enter your correct password to login",
        [
          {
            text: 'OK',
            style: 'default',
          }
        ],
        { cancelable: true }
      );
      return;
    } else if (!emailRegex.test(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address (e.g. name@mail.com)");
      return;
    } else if (!passwordRegex.test(password)) {
      Alert.alert("Invalid Password",
        "Password must be 8+ characters with at least one uppercase letter and one number.");
      return;
    }

    else {
      navigation.navigate("mainTab");
    }
  };
  return (
    <View style={styles.pageBg}>
      <View style={styles.pagePadding}>
        <View style={styles.logoArea}>
          <Image
            source={require("../assets/instagram.png")}
            style={styles.topImage} />
        </View>
        <View style={[styles.inputBox, active === 'email' && { borderColor: '#bbd1d8f1' }]}>
          <Text style={[
            styles.label,
            (active === 'email' || email !== "") ? styles.labelMove : styles.labelInitial
          ]}>Email</Text>
          <TextInput
            onFocus={() => setActive("email")}
            onBlur={() => setActive("")}
            onChangeText={(val) => setEmail(val)}
            value={email}
            style={{
              flex: 1,
              color: 'white',
              paddingTop: 30,
              paddingHorizontal: 15,
              height: 60
            }} />
        
    <View style={{ justifyContent: 'center', paddingRight: 10 }}>
          {email !== "" && (
            <TouchableOpacity onPress={() => setEmail("")}>
               <Svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"
                width={23} height={23}><Path d="M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z" fill={'#a9b6baf1'}/></Svg>           
            </TouchableOpacity>
          )}
        </View>



        </View>
        <View style={[styles.inputBox, active === 'password' && { borderColor: '#bbd1d8f1' }]}>
          <Text style={[
            styles.label,
            (active === 'password' || password !== "") ? styles.labelMove : styles.labelInitial

          ]}>Password</Text>
          <TextInput
            onFocus={() => setActive("password")}
            onBlur={() => setActive("")}
            onChangeText={(val) => setPass(val)}
            secureTextEntry={isPasswordVisible}
            value={password}
            style={{
              flex: 1,
              color: 'white',
              paddingTop: 30,
              paddingHorizontal: 15,
              height: 60
            }} />

    <View style={{ justifyContent: 'center', paddingRight: 10 }}>
               {password !== "" && (
                 <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Svg viewBox="0 0 576 512" width={22} height={22}>
                <Path
                  fill={isPasswordVisible ? "#a9b6baf1" : "#05a6fd" }
                  d="M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64a64 64 0 1 0 0 128 64 64 0 1 0 0-128z"
                />
              </Svg>
            </TouchableOpacity>
              )}
           
          </View>

        </View>
        <TouchableOpacity onPress={handleRegister}>
          <View style={styles.loginBtn} >
            <Text style={styles.loginText}>Log in</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.forgetText}>Forgot password?</Text>

        <View style={styles.bottomArea}>
          <TouchableOpacity onPress={() => navigation.navigate("Registeration")}>
            <View style={styles.createBtn}>
              <Text style={styles.createText}>Create new account</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.metaArea}>
            <View>
              <Svg xmlns="http://www.w3.org/2000/svg"
                width={20}
                height={20}
                viewBox="0 0 640 640">
                <Path d="M640 381.9C640 473.2 600.6 530.4 529.7 530.4C467.1 530.4 433.9 495.8 372.8 393.8L341.4 341.2C333.1 328.7 326.9 317 320.2 306.2C300.1 340 273.1 389.2 273.1 389.2C206.1 505.8 168.5 530.4 116.2 530.4C43.4 530.4 0 473.1 0 384.5C0 241.5 79.8 106.4 183.9 106.4C234.1 106.4 277.7 131.1 328.7 195.9C365.8 145.8 406.8 106.4 459.3 106.4C558.4 106.4 640 232.1 640 381.9zM287.4 256.2C244.5 194.1 216.5 175.7 183 175.7C121.1 175.7 69.2 281.8 69.2 385.7C69.2 434.2 87.7 461.4 118.8 461.4C149 461.4 167.8 442.4 222 357.6C222 357.6 246.7 318.5 287.4 256.2zM531.2 461.4C563.4 461.4 578.1 433.9 578.1 386.5C578.1 262.3 523.8 161.1 454.9 161.1C421.7 161.1 393.8 187 360 239.1C369.4 252.9 379.1 268.1 389.3 284.5L426.8 346.9C485.5 441 500.3 461.4 531.2 461.4z" fill="#88a2b8" />
              </Svg>
            </View>
            <View style={styles.metaSpace}>
              <Text style={styles.metaText}>Meta</Text>
            </View>
          </View>
        </View>

      </View>

    </View>
  )
}

export default Login

const styles = StyleSheet.create({

  pageBg: {
    flex: 1,
    backgroundColor: '#111e22',

  },
  pagePadding: {
    marginHorizontal: 15,
    top: 120,
  },

  logoArea: {
    marginVertical: 72,
    justifyContent: 'center',
    alignItems: 'center'
  },
  topImage: {
    width: 60,
    height: 60,
  },
  inputBox: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    height: 58,
    marginTop: 15,
    borderRadius: 17,
    padding: 4,
    backgroundColor: "transperent",
    borderColor: '#45595ff1',
    borderWidth: 1,

  },


  forgetText: {
    textAlign: 'center',
    fontSize: 16,
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white'
  },

  loginText: {
    textAlign: 'center',
    fontSize: 16,
    color: 'white'
  },


  loginBtn: {
    backgroundColor: '#0960cb',
    borderRadius: 25,
    height: 43,
    marginVertical: 15,
    alignItems: 'center',
    justifyContent: 'center'

  },

  bottomArea: {
    marginTop: 155
  },
  createBtn: {
    borderWidth: 1,
    borderColor: '#239cff',
    borderRadius: 20,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  createText: {
    color: '#239cff',
    fontSize: 16,
    textAlign: 'center'
  },
  metaArea: {
    marginVertical: 20,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4

  },
  metaText: {
    color: '#88a2b8',
    fontWeight: 'bold',
    fontSize: 16
  },

  label: {
    marginStart: 15,
    color: '#9fb1bff1',
    position: 'absolute'
  },
  labelInitial: {
    top: 18,
  },

  labelMove: {
    top: 8,

  }



})
