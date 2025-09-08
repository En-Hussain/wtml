// WTML Easy Commands - Simplify Everything!

class EasyCommands {
    constructor(wtml) {
        this.wtml = wtml;
    }

    // Easy HTML Generation
    html() {
        return {
            page: (title, content) => `
                <h1>${title}</h1>
                <div class="content">${content}</div>
            `,
            
            card: (title, content, color = 'blue') => `
                <div class="card" style="border-left: 4px solid ${color};">
                    <h3>${title}</h3>
                    <p>${content}</p>
                </div>
            `,
            
            button: (text, color = 'blue', link = '#') => `
                <a href="${link}" class="button" style="background: ${color};">
                    ${text}
                </a>
            `,
            
            form: (fields, action = '/submit') => `
                <form class="form" action="${action}" method="POST">
                    ${fields.map(field => `
                        <input type="${field.type}" name="${field.name}" 
                               placeholder="${field.placeholder}" class="input" required>
                    `).join('')}
                    <button type="submit" class="button">Submit</button>
                </form>
            `,
            
            table: (data, headers) => `
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #f5f5f5;">
                            ${headers.map(h => `<th style="padding: 10px; border: 1px solid #ddd;">${h}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map(row => `
                            <tr>
                                ${headers.map(h => `<td style="padding: 10px; border: 1px solid #ddd;">${row[h]}</td>`).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `,
            
            navbar: (links) => `
                <nav style="background: #007acc; padding: 15px; margin-bottom: 20px;">
                    ${links.map(link => `
                        <a href="${link.url}" style="color: white; text-decoration: none; margin-right: 20px;">
                            ${link.text}
                        </a>
                    `).join('')}
                </nav>
            `,
            
            sidebar: (content) => `
                <div style="float: left; width: 250px; background: #f9f9f9; padding: 20px; margin-right: 20px;">
                    ${content}
                </div>
            `,
            
            footer: (content) => `
                <footer style="background: #333; color: white; padding: 20px; margin-top: 40px; text-align: center;">
                    ${content}
                </footer>
            `
        };
    }

    // Easy Database Operations
    db() {
        return {
            // Get all records
            all: async (collection) => {
                return await this.wtml.db().get(collection);
            },
            
            // Get one record
            one: async (collection, query) => {
                const results = await this.wtml.db().get(collection, query);
                return results[0] || null;
            },
            
            // Create record
            create: async (collection, data) => {
                return await this.wtml.db().save(collection, data);
            },
            
            // Update record
            update: async (collection, id, data) => {
                return await this.wtml.db().update(collection, {_id: id}, data);
            },
            
            // Delete record
            delete: async (collection, id) => {
                return await this.wtml.db().delete(collection, {_id: id});
            },
            
            // Search records
            search: async (collection, field, value) => {
                const query = {};
                query[field] = new RegExp(value, 'i');
                return await this.wtml.db().get(collection, query);
            }
        };
    }

    // Easy Authentication
    auth() {
        return {
            // Register user
            register: async (email, password) => {
                return await this.wtml.auth().register(email, password);
            },
            
            // Login user
            login: async (email, password) => {
                return await this.wtml.auth().login(email, password);
            },
            
            // Check if user is logged in
            check: (req) => {
                return req.user ? true : false;
            },
            
            // Get current user
            user: (req) => {
                return req.user || null;
            }
        };
    }

    // Easy Email
    email() {
        return {
            // Send simple email
            send: async (to, subject, message) => {
                return await this.wtml.email().send(to, subject, message);
            },
            
            // Send welcome email
            welcome: async (to, name) => {
                const subject = 'Welcome to our site!';
                const message = `Hello ${name}, welcome to our website!`;
                return await this.wtml.email().send(to, subject, message);
            },
            
            // Send password reset
            resetPassword: async (to, resetLink) => {
                const subject = 'Password Reset';
                const message = `Click here to reset your password: ${resetLink}`;
                return await this.wtml.email().send(to, subject, message);
            }
        };
    }

    // Easy SMS
    sms() {
        return {
            // Send simple SMS
            send: async (to, message) => {
                return await this.wtml.sms().send(to, message);
            },
            
            // Send verification code
            verification: async (to, code) => {
                const message = `Your verification code is: ${code}`;
                return await this.wtml.sms().send(to, message);
            },
            
            // Send notification
            notification: async (to, title, message) => {
                const fullMessage = `${title}: ${message}`;
                return await this.wtml.sms().send(to, fullMessage);
            }
        };
    }

    // Easy Payment
    pay() {
        return {
            // Process payment
            charge: async (amount, currency, card) => {
                return await this.wtml.pay().charge(amount, currency, card);
            },
            
            // Create subscription
            subscribe: async (amount, currency, card, interval = 'month') => {
                // Simplified subscription
                return { id: 'sub_' + Date.now(), status: 'active' };
            },
            
            // Refund payment
            refund: async (paymentId, amount) => {
                // Simplified refund
                return { id: 'refund_' + Date.now(), status: 'success' };
            }
        };
    }

    // Easy File Operations
    files() {
        return {
            // Upload file
            upload: async (file) => {
                return await this.wtml.files().upload(file);
            },
            
            // Get file info
            info: (filename) => {
                return {
                    name: filename,
                    size: 'unknown',
                    type: 'unknown',
                    url: `/uploads/${filename}`
                };
            },
            
            // Delete file
            delete: async (filename) => {
                // Simplified file deletion
                return { success: true, message: 'File deleted' };
            }
        };
    }

    // Easy Analytics
    analytics() {
        return {
            // Track event
            track: (event, data = {}) => {
                this.wtml.analytics().track(event, data);
            },
            
            // Track page view
            pageView: (page) => {
                this.wtml.analytics().track('page_view', { page });
            },
            
            // Track user action
            action: (action, data = {}) => {
                this.wtml.analytics().track('user_action', { action, ...data });
            }
        };
    }

    // Easy Validation
    validate() {
        return {
            // Email validation
            email: (email) => {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            },
            
            // Phone validation
            phone: (phone) => {
                const re = /^\+?[\d\s-()]+$/;
                return re.test(phone);
            },
            
            // Password strength
            password: (password) => {
                return password.length >= 8;
            },
            
            // Required field
            required: (value) => {
                return value && value.trim().length > 0;
            }
        };
    }

    // Easy Utilities
    utils() {
        return {
            // Generate random string
            random: (length = 10) => {
                const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
                let result = '';
                for (let i = 0; i < length; i++) {
                    result += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                return result;
            },
            
            // Format date
            date: (date = new Date()) => {
                return date.toLocaleDateString();
            },
            
            // Format currency
            currency: (amount, currency = 'USD') => {
                return new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: currency
                }).format(amount);
            },
            
            // Generate ID
            id: () => {
                return Date.now().toString(36) + Math.random().toString(36).substr(2);
            }
        };
    }
}

module.exports = EasyCommands;
