import React, { useState, useEffect } from 'react'
import {
    Phone, Mail, MapPin, Clock, Send, User, MessageSquare,
    Building, Calendar, Video, CheckCircle, ArrowRight,
    Shield, Globe, ChevronDown, Briefcase, Star, Zap,
    Award, Users, Headphones, Rocket, Target, Eye
} from 'lucide-react';

const HeroContact = () => {
    const [activeOffice, setActiveOffice] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [currentFeature, setCurrentFeature] = useState(0);

    const offices = [
        {
            city: 'San Francisco', country: 'USA', address: '123 Innovation Drive, Suite 400',
            phone: '+1 (555) 123-4567', email: 'sf@hansolsimutech.com'
        },
        {
            city: 'Seoul', country: 'South Korea', address: '456 Gangnam Boulevard, Floor 15',
            phone: '+82 2-1234-5678', email: 'seoul@hansolsimutech.com'
        },
        {
            city: 'Munich', country: 'Germany', address: '789 Technology Park, Building C',
            phone: '+49 89-1234-5678', email: 'munich@hansolsimutech.com'
        }
    ];

    const contactFeatures = [
        {
            title: 'Instant Response',
            description: 'Get immediate answers to your technical questions',
            icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6" />,
            color: 'from-yellow-400 to-orange-500'
        },
        {
            title: 'Expert Consultation',
            description: 'Speak directly with senior engineering specialists',
            icon: <Award className="w-5 h-5 sm:w-6 sm:h-6" />,
            color: 'from-purple-400 to-pink-500'
        },
        {
            title: 'Project Assessment',
            description: 'Free technical evaluation of your requirements',
            icon: <Target className="w-5 h-5 sm:w-6 sm:h-6" />,
            color: 'from-green-400 to-emerald-500'
        }
    ];

    const stats = [
        { number: '2hrs', label: 'Response Time' },
        { number: '24/7', label: 'Support' },
        { number: '500+', label: 'Projects' },
        { number: '98%', label: 'Satisfaction' }
    ];

    useEffect(() => {
        setIsVisible(true);

        const interval = setInterval(() => {
            setCurrentFeature(prev => (prev + 1) % contactFeatures.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            {/* FIRST SECTION - Information & Introduction (100vh) */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
                {/* Enhanced Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50/50 to-pink-50/30" />
                <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-conic from-blue-400 via-purple-500 to-pink-400 rounded-full opacity-10 blur-3xl animate-spin" style={{ animationDuration: '20s' }} />
                <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-80 h-48 sm:h-80 bg-gradient-conic from-emerald-400 via-cyan-500 to-blue-400 rounded-full opacity-15 blur-3xl animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />

                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                </div>

                <div className="relative w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-30">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

                        {/* Left Side - Main Content */}
                        <div className={`text-center lg:text-left transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
                            }`}>



                            {/* Main Title */}
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 leading-tight pt-5 md:pt-0">
                                <span className="text-gray-900">Let's </span>
                                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Connect
                                </span>
                            </h1>

                            <p className="text-lg sm:text-xl lg:text-xl text-gray-600 leading-relaxed mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
                                Ready to transform your engineering challenges into breakthrough solutions?
                                Our team of experts is here to help you succeed.
                            </p>
                            <div className="grid grid-cols-2 gap-4 sm:gap-6">
                                {stats.map((stat, index) => (
                                    <div key={index} className={`bg-white/70 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center shadow-lg border border-white/50 transform transition-all duration-700 hover:scale-105 hover:shadow-xl ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                                        }`} style={{ transitionDelay: `${index * 150 + 500}ms` }}>
                                        <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-blue-600 mb-2">{stat.number}</div>
                                        <div className="text-xs sm:text-sm font-semibold text-gray-700">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Trust Indicators */}
                            <div className="flex flex-wrap gap-2 sm:gap-4 justify-center lg:justify-start mt-6 sm:mt-8">
                                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2 shadow-md">
                                    <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                                    <span className="text-xs sm:text-sm font-medium text-gray-700">Secure</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2 shadow-md">
                                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                                    <span className="text-xs sm:text-sm font-medium text-gray-700">No Obligation</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-3 sm:px-4 py-2 shadow-md">
                                    <Globe className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
                                    <span className="text-xs sm:text-sm font-medium text-gray-700">Global</span>
                                </div>
                            </div>

                        </div>

                        {/* Right Side - Stats Grid */}
                        <div className={`mt-8 lg:mt-0 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
                            }`}>
                            {/* Header Badge */}
                            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-lg border border-gray-200 mb-6 sm:mb-8">
                                <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
                                <span className="text-xs sm:text-sm font-semibold text-gray-700">Expert Support Team</span>
                            </div>
                            {/* Dynamic Features */}
                            <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Why Choose Our Support?</h3>

                                {contactFeatures.map((feature, index) => (
                                    <div key={index} className={`flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all duration-500 ${currentFeature === index
                                        ? 'bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200 scale-105'
                                        : 'bg-white/40 backdrop-blur-sm border border-white/50'
                                        }`}>
                                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white shadow-lg ${currentFeature === index ? 'scale-110 rotate-3' : ''
                                            } transition-all duration-500`}>
                                            {feature.icon}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1">{feature.title}</h4>
                                            <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                                <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                                    <span className="flex items-center justify-center gap-2 sm:gap-3">
                                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                                        <span className="text-sm sm:text-base">Schedule Free Consultation</span>
                                    </span>
                                </button>

                                <button className="group border-2 border-gray-300 text-gray-700 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300">
                                    <span className="flex items-center justify-center gap-2 sm:gap-3">
                                        <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                                        <span className="text-sm sm:text-base">Start Live Chat</span>
                                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            {/* SECOND SECTION - Contact Card (100vh) */}
            <section className="relative min-h-screen flex items-center py-12 sm:py-20 overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50/30">
                {/* Background Elements */}
                <div className="absolute top-1/4 right-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 left-1/4 w-32 sm:w-56 h-32 sm:h-56 bg-gradient-to-r from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-pulse delay-1000" />

                <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">

                        {/* Section Header */}
                        <div className="text-center mb-8 sm:mb-12">
                            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-lg border border-gray-200 mb-4 sm:mb-6">
                                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                                <span className="text-xs sm:text-sm font-semibold text-gray-700">Direct Expert Access</span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3 sm:mb-4">
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    Get In Touch
                                </span>
                            </h2>
                            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                                Choose your preferred way to connect with our engineering experts
                            </p>
                        </div>

                        {/* Enhanced Contact Card */}
                        <div className="relative">
                            {/* Floating background elements */}
                            <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 blur-2xl animate-pulse" />
                            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 blur-2xl animate-pulse delay-1000" />

                            {/* Main contact card */}
                            <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-2xl border border-white/20 overflow-hidden">
                                {/* Background pattern */}
                                <div className="absolute inset-0 bg-white/5 opacity-50">
                                    <div className="absolute inset-0" style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v20h20z'/%3E%3C/g%3E%3C/svg%3E")`,
                                    }} />
                                </div>

                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-white/10 rounded-full blur-2xl" />
                                <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 bg-white/10 rounded-full blur-xl" />

                                <div className="relative z-10">
                                    {/* Header */}
                                    <div className="text-center mb-6 sm:mb-8">
                                        <h3 className="text-2xl sm:text-3xl font-black mb-3">Speak to Our Experts</h3>
                                        <p className="text-blue-100 text-base sm:text-lg leading-relaxed">
                                            Skip the sales pitch. Connect directly with our engineering team.
                                        </p>
                                    </div>

                                    {/* Contact methods */}
                                    <div className="grid sm:grid-cols-1 gap-4 sm:gap-6 mb-6 sm:mb-8">
                                        <div className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl hover:bg-white/20 transition-all duration-300 cursor-pointer">
                                            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                <Phone className="w-5 h-5 sm:w-7 sm:h-7" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="font-bold text-base sm:text-lg">Direct Engineering Line</div>
                                                <div className="text-blue-100 text-sm sm:text-lg">+1 (555) 123-4567</div>
                                                <div className="text-blue-200 text-xs sm:text-sm">24/7 for urgent projects</div>
                                            </div>
                                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                                        </div>

                                        <div className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl hover:bg-white/20 transition-all duration-300 cursor-pointer">
                                            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                <Mail className="w-5 h-5 sm:w-7 sm:h-7" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="font-bold text-base sm:text-lg">Engineering Team</div>
                                                <div className="text-blue-100 text-sm sm:text-lg break-all">engineering@hansolsimutech.com</div>
                                                <div className="text-blue-200 text-xs sm:text-sm">Detailed project discussions</div>
                                            </div>
                                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                                        </div>

                                        <div className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl hover:bg-white/20 transition-all duration-300 cursor-pointer">
                                            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                <Video className="w-5 h-5 sm:w-7 sm:h-7" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="font-bold text-base sm:text-lg">Video Consultation</div>
                                                <div className="text-blue-100 text-sm sm:text-lg">Free 30-minute call</div>
                                                <div className="text-blue-200 text-xs sm:text-sm">Screen sharing available</div>
                                            </div>
                                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                                        </div>
                                    </div>

                                    {/* Emergency contact */}
                                    <div className="bg-red-500/20 border border-red-400/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
                                        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                                            <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-red-300" />
                                            <span className="font-bold text-base sm:text-lg">Urgent Support</span>
                                        </div>
                                        <p className="text-red-100 text-sm sm:text-base mb-3">
                                            Critical project issues? Emergency response team standing by.
                                        </p>
                                        <button className="bg-red-500 hover:bg-red-400 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-300">
                                            Emergency Hotline
                                        </button>
                                    </div>

                                    {/* Bottom CTA */}
                                    <div className="text-center">
                                        <button className="group w-full bg-white text-blue-600 py-3 sm:py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                                            <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                                                <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
                                                <span className="text-sm sm:text-base">Get Started Today</span>
                                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                                            </span>
                                            <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 sm:w-2 sm:h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30 animate-float"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${i * 0.8}s`,
                                animationDuration: `${5 + Math.random() * 3}s`
                            }}
                        />
                    ))}
                </div>
            </section>

            {/* Custom CSS */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { 
                        transform: translateY(0px) rotate(0deg); 
                        opacity: 0.3;
                    }
                    33% { 
                        transform: translateY(-15px) rotate(120deg); 
                        opacity: 0.6;
                    }
                    66% { 
                        transform: translateY(8px) rotate(240deg); 
                        opacity: 0.4;
                    }
                }
                
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                
                .bg-gradient-conic {
                    background: conic-gradient(from 0deg, var(--tw-gradient-stops));
                }

                @media (max-width: 640px) {
                    .min-h-screen {
                        min-height: 100dvh;
                    }
                }
            `}</style>
        </div>
    )
}

export default HeroContact